import test from 'node:test';
import assert from 'node:assert/strict';
import { createApprovalService } from '../approvalService.js';

function setup(childMode = true) {
  const requests = [];
  const service = createApprovalService({
    approvalRepository: {
      async insert(payload) {
        const row = { ...payload, id: `a_${requests.length + 1}`, created_at: new Date().toISOString() };
        requests.push(row);
        return row;
      },
      async update(id, patch) {
        const row = requests.find((r) => r.id === id);
        Object.assign(row, patch);
        return row;
      },
      async getLatestPendingByUserAndType(userId, type) {
        return requests.find((r) => r.user_id === userId && r.type === type && r.status === 'pending') || null;
      },
      async listByUserId(userId) {
        return requests.filter((r) => r.user_id === userId);
      }
    },
    guardianSettingsRepository: {
      async getByUserId() {
        return {
          child_mode: childMode,
          approval_policy: { manual_order: true, auto_order_enable: true, plan_change: true }
        };
      }
    }
  });

  return { service, requests };
}

test('creates approval request when child mode requires it', async () => {
  const { service, requests } = setup(true);
  const result = await service.assertActionAllowed('u1', 'manual_order');
  assert.equal(result.allowed, false);
  assert.equal(requests.length, 1);
});

test('allows action when child mode disabled', async () => {
  const { service, requests } = setup(false);
  const result = await service.assertActionAllowed('u1', 'manual_order');
  assert.equal(result.allowed, true);
  assert.equal(requests.length, 0);
});
