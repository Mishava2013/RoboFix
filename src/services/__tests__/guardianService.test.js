import test from 'node:test';
import assert from 'node:assert/strict';
import { createGuardianService } from '../guardianService.js';

function setup() {
  const links = [];
  const settings = { child_mode: true, approval_policy: { manual_order: true, auto_order_enable: true, plan_change: true } };

  return createGuardianService({
    guardianRepository: {
      async insert(payload) {
        const row = { ...payload, id: `g_${links.length + 1}` };
        links.push(row);
        return row;
      },
      async listByChildUserId(userId) {
        return links.filter((l) => l.child_user_id === userId);
      }
    },
    guardianSettingsRepository: {
      async getByUserId() {
        return settings;
      },
      async updateByUserId(_userId, patch) {
        Object.assign(settings, patch);
        return settings;
      }
    }
  });
}

test('guardian settings persist updates', async () => {
  const service = setup();
  const updated = await service.updateGuardianSettings('u1', { child_mode: false });
  assert.equal(updated.child_mode, false);
});

test('child-mode restriction returns blocked for manual orders', async () => {
  const service = setup();
  const check = await service.canProceed('u1', 'manual_order');
  assert.equal(check.allowed, false);
});
