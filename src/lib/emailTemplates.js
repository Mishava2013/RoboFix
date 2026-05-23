const SIGNOFF = '— RoboFix';

function buildTemplate(subject, bodyLines) {
  const text = `${subject}\n\n${bodyLines.join('\n')}\n\n${SIGNOFF}`;
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#111">
      <h2>RoboFix</h2>
      <h3>${subject}</h3>
      ${bodyLines.map((line) => `<p>${line}</p>`).join('')}
      <p>${SIGNOFF}</p>
    </div>
  `.trim();
  return { subject, text, html };
}

export function renderEmailTemplate(type, data = {}) {
  switch (type) {
    case 'care_task_due':
      return buildTemplate('Care task reminder', [
        `Your care task${data.taskName ? ` (${data.taskName})` : ''} is due soon.`,
        'Open RoboFix to review the recommended maintenance steps.'
      ]);
    case 'scan_reminder':
      return buildTemplate('Scan reminder', [
        'It is time to run your next health scan.',
        'Open RoboFix to run the scan and keep your robot vacuum in good shape.'
      ]);
    case 'order_created':
      return buildTemplate('Order created', [
        `Your order${data.orderId ? ` ${data.orderId}` : ''} has been created.`,
        'We will notify you as its status changes.'
      ]);
    case 'order_status_changed':
      return buildTemplate('Order status updated', [
        `Your order status is now ${data.status || 'updated'}.`,
        'Open RoboFix to review details.'
      ]);
    case 'billing_status_changed':
      return buildTemplate('Billing status changed', [
        `Your billing status is now ${data.billingStatus || 'updated'}.`,
        'Open billing settings in RoboFix to review your plan.'
      ]);
    case 'auto_order_created':
      return buildTemplate('Auto-order created', [
        `RoboFix created an auto-order${data.orderId ? ` (${data.orderId})` : ''}.`,
        'Open the app if you want to review or cancel this order.'
      ]);
    case 'guardian_approval_requested':
      return buildTemplate('Guardian approval requested', [
        'A child-safe action is waiting for guardian approval.',
        'Open RoboFix to approve or reject the request.'
      ]);
    case 'support_request_confirmation':
      return buildTemplate('Support request received', [
        'Thanks for contacting RoboFix Support.',
        'We received your request and will follow up soon.'
      ]);
    case 'account_notice':
      return buildTemplate('Account notice', [
        data.message || 'There is an update on your account.',
        'Open RoboFix for details.'
      ]);
    default:
      return buildTemplate('RoboFix notification', [
        data.message || 'You have a new notification in RoboFix.',
        'Open the app for details.'
      ]);
  }
}
