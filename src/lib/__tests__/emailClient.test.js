import test from 'node:test';
import assert from 'node:assert/strict';
import { createEmailClient } from '../emailClient.js';

function withEnv(next, fn) {
  const backup = { ...process.env };
  process.env = { ...process.env, ...next };
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      process.env = backup;
    });
}

test('EMAIL_ENABLED=false does not require resend package', async () => {
  await withEnv({ EMAIL_ENABLED: 'false', EMAIL_TEST_MODE: 'false' }, async () => {
    const client = createEmailClient();
    const result = await client.send({
      to: 'user@example.test',
      subject: 'Subject',
      html: '<p>Body</p>',
      text: 'Body'
    });

    assert.equal(result.skipped, true);
    assert.equal(result.reason, 'EMAIL_DISABLED');
  });
});

test('EMAIL_ENABLED=true and missing resend package returns clear error', async () => {
  await withEnv(
    {
      EMAIL_ENABLED: 'true',
      EMAIL_TEST_MODE: 'false',
      RESEND_API_KEY: 're_test_key',
      EMAIL_FROM: 'RoboFix <noreply@example.test>',
      EMAIL_REPLY_TO: 'support@example.test'
    },
    async () => {
      const client = createEmailClient();

      await assert.rejects(
        () => client.send({ to: 'user@example.test', subject: 'Subject', html: '<p>Body</p>', text: 'Body' }),
        /Resend package is not installed\. Run npm install resend\./
      );
    }
  );
});
