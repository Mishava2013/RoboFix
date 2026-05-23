import { EmailConfigurationError, EmailRecipientError } from './emailErrors.js';
import { getEmailConfig, validateResendEnvForEmail } from './env.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email) {
  return EMAIL_RE.test(String(email || '').trim());
}

export function createEmailClient() {
  let resend = null;

  return {
    async send({ to, subject, html, text, metadata = {} }) {
      const config = getEmailConfig();

      if (!config.enabled) {
        return { skipped: true, reason: 'EMAIL_DISABLED' };
      }

      validateResendEnvForEmail();

      if (!isValidEmail(to)) {
        throw new EmailRecipientError('Invalid recipient email address.');
      }

      if (config.testMode) {
        if (config.safeRecipient && to !== config.safeRecipient) {
          return { skipped: true, reason: 'EMAIL_TEST_MODE_RECIPIENT_BLOCKED' };
        }

        console.info('[email] simulated delivery in EMAIL_TEST_MODE', {
          to,
          subject,
          metadata
        });
        return { id: `sim_${Date.now()}`, simulated: true };
      }

      if (!resend) {
        if (!config.resendApiKey) {
          throw new EmailConfigurationError('EMAIL_ENABLED=true but RESEND_API_KEY is missing.');
        }
        try {
          const { Resend } = await import('resend');
          resend = new Resend(config.resendApiKey);
        } catch (error) {
          if (error?.code === 'ERR_MODULE_NOT_FOUND' || String(error?.message || '').includes("Cannot find package 'resend'")) {
            throw new EmailConfigurationError('Resend package is not installed. Run npm install resend.');
          }
          throw error;
        }
      }

      const response = await resend.emails.send({
        from: config.from,
        replyTo: config.replyTo,
        to,
        subject,
        html,
        text,
        headers: {
          'X-RoboFix-Source': 'notification'
        }
      });

      if (response.error) {
        throw new Error(response.error.message || 'Resend send failed.');
      }

      return { id: response.data?.id || null };
    }
  };
}
