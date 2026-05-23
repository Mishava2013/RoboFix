import test from 'node:test';
import assert from 'node:assert/strict';
import { createAccountService } from '../accountService.js';

function setup() {
  const profile = { user_id: 'u1', display_name: 'Alex', timezone: 'UTC', household_name: 'Home', email: 'alex@example.test' };
  const deleteRequests = [];

  const service = createAccountService({
    profileRepository: {
      async getByUserId() { return profile; },
      async updateByUserId(_userId, patch) { Object.assign(profile, patch); return profile; }
    },
    authRepository: {
      async requestPasswordReset(email) { return { sent: true, email }; }
    },
    accountRequestRepository: {
      async insert(payload) { const row = { ...payload, id: `dr_${deleteRequests.length + 1}` }; deleteRequests.push(row); return row; }
    }
  });

  return { service, profile, deleteRequests };
}

test('updates profile successfully', async () => {
  const { service } = setup();
  const updated = await service.updateProfile('u1', { display_name: 'Alex P' });
  assert.equal(updated.display_name, 'Alex P');
});

test('delete request requires explicit confirmation', async () => {
  const { service, deleteRequests } = setup();
  await assert.rejects(() => service.requestAccountDeletion('u1', 'WRONG'));
  await service.requestAccountDeletion('u1', 'DELETE');
  assert.equal(deleteRequests.length, 1);
});
