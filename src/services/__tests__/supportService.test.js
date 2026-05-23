import test from 'node:test';
import assert from 'node:assert/strict';
import { createSupportService } from '../supportService.js';

function setup() {
  const rows = [];
  return createSupportService({
    supportRepository: {
      async insert(payload) {
        const row = { ...payload, id: `sr_${rows.length + 1}` };
        rows.push(row);
        return row;
      },
      async listByUserId(userId) {
        return rows.filter((row) => row.user_id === userId);
      }
    }
  });
}

test('creates support request', async () => {
  const service = setup();
  const request = await service.createSupportRequest('u1', {
    category: 'account',
    subject: 'Need help',
    message: 'Please assist with account update.'
  });

  assert.equal(request.status, 'open');
});

test('rejects invalid support category', async () => {
  const service = setup();
  await assert.rejects(() => service.createSupportRequest('u1', { category: 'invalid', subject: 'X', message: 'Y' }));
});
