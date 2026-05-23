import test from 'node:test';
import assert from 'node:assert/strict';
import { createEmailDeliveryService } from '../emailDeliveryService.js';

function buildFixtures({ emailEnabled = true, email = 'user@example.test', failSend = false } = {}) {
  const deliveries = new Map();
  deliveries.set('d1', { id: 'd1', notification_id: 'n1', channel: 'email', status: 'pending' });

  const deliveryRepository = {
    async insert(payload) {
      const id = `d${deliveries.size + 1}`;
      const row = { id, ...payload };
      deliveries.set(id, row);
      return row;
    },
    async update(id, patch) {
      const row = { ...(deliveries.get(id) || {}), ...patch };
      deliveries.set(id, row);
      return row;
    },
    async listPendingEmail() {
      return [...deliveries.values()].filter((d) => d.channel === 'email' && d.status === 'pending');
    },
    async findPendingByNotificationId(notificationId, channel) {
      return [...deliveries.values()].find((d) => d.notification_id === notificationId && d.channel === channel && d.status === 'pending') || null;
    }
  };

  const notificationRepository = {
    async getById(id) {
      if (id !== 'n1') return null;
      return { id: 'n1', user_id: 'u1', type: 'scan_reminder', body: 'Scan now', metadata: {} };
    }
  };

  const preferencesRepository = {
    async getByUserId() {
      return { email_enabled: emailEnabled, disabled_types: [] };
    }
  };

  const profileRepository = {
    async getByUserId() {
      return { email };
    }
  };

  const emailClient = {
    async send() {
      if (failSend) {
        throw new Error('provider failed');
      }
      return { id: 'msg_123' };
    }
  };

  return { deliveryRepository, notificationRepository, preferencesRepository, profileRepository, emailClient, deliveries };
}

test('EMAIL_ENABLED=false style preference skips sending', async () => {
  const fixtures = buildFixtures({ emailEnabled: false });
  const service = createEmailDeliveryService(fixtures);
  const result = await service.processPendingEmailDeliveries(10);
  assert.equal(result[0].reason, 'EMAIL_PREFERENCE_DISABLED');
});

test('pending delivery is marked sent on success', async () => {
  const fixtures = buildFixtures();
  const service = createEmailDeliveryService(fixtures);
  await service.processPendingEmailDeliveries(10);
  const row = fixtures.deliveries.get('d1');
  assert.equal(row.status, 'sent');
  assert.equal(row.provider_message_id, 'msg_123');
});

test('pending delivery is marked failed on provider error', async () => {
  const fixtures = buildFixtures({ failSend: true });
  const service = createEmailDeliveryService(fixtures);
  await service.processPendingEmailDeliveries(10);
  const row = fixtures.deliveries.get('d1');
  assert.equal(row.status, 'failed');
  assert.match(row.error_message, /provider failed/);
});

test('invalid email is rejected clearly', async () => {
  const fixtures = buildFixtures({ email: 'bad-address' });
  const service = createEmailDeliveryService({
    ...fixtures,
    emailClient: {
      async send({ to }) {
        if (!to.includes('@')) {
          throw new Error('Invalid recipient email address.');
        }
        return { id: 'msg_123' };
      }
    }
  });

  await service.processPendingEmailDeliveries(10);
  const row = fixtures.deliveries.get('d1');
  assert.equal(row.status, 'failed');
  assert.match(row.error_message, /Invalid recipient/);
});
