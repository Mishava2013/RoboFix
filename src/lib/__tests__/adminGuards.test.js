import test from 'node:test';
import assert from 'node:assert/strict';
import { isAdminRole, assertAdmin, ensureSupportedRobotType } from '../adminGuards.js';

test('isAdminRole returns true only for admin', () => {
  assert.equal(isAdminRole('admin'), true);
  assert.equal(isAdminRole('user'), false);
});

test('assertAdmin throws for non-admin', () => {
  assert.throws(() => assertAdmin('user'));
});

test('ensureSupportedRobotType blocks unsupported types', () => {
  assert.doesNotThrow(() => ensureSupportedRobotType('robot_vacuum'));
  assert.throws(() => ensureSupportedRobotType('lawn_mower'));
});
