const copyByType = {
  care_task_due: {
    title: 'Care task due',
    body: 'Your robot vacuum care task is due. Keep your routine up to date.'
  },
  scan_reminder: {
    title: 'Scan reminder',
    body: 'Time for a new robot vacuum health scan.'
  },
  order_created: {
    title: 'Order created',
    body: 'Your parts order has been created.'
  },
  order_status_changed: {
    title: 'Order status changed',
    body: 'Your order status has been updated.'
  },
  billing_status_changed: {
    title: 'Billing status changed',
    body: 'Your plan billing status changed. Review your account details.'
  },
  auto_order_created: {
    title: 'Auto-order created',
    body: 'A new auto-order was created for an approved robot vacuum part.'
  },
  account_notice: {
    title: 'Account notice',
    body: 'There is an account update that needs your attention.'
  }
};

export function getNotificationCopy(type, data = {}) {
  const base = copyByType[type] || copyByType.account_notice;
  return {
    title: data.title || base.title,
    body: data.body || base.body
  };
}
