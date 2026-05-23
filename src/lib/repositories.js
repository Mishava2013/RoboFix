const userPlans = new Map();
const subscriptionEvents = [];
const demoParts = new Map();
const demoSupplierProducts = new Map();
const orders = new Map();
const notifications = new Map();
const deliveries = new Map();
const notificationPreferences = new Map();
const careTasks = [];
const scanReminders = [];

export const userPlanRepository = {
  async getByUserId(userId) {
    return userPlans.get(userId) || {
      user_id: userId,
      plan_code: 'free',
      billing_status: 'none',
      stripe_customer_id: null,
      stripe_subscription_id: null,
      stripe_price_id: null,
      current_period_end: null,
      cancel_at_period_end: false
    };
  },
  async updateByUserId(userId, payload) {
    const current = await this.getByUserId(userId);
    const next = { ...current, ...payload, user_id: userId };
    userPlans.set(userId, next);
    return next;
  },
  async updateByStripeCustomerId(customerId, payload) {
    for (const [userId, plan] of userPlans.entries()) {
      if (plan.stripe_customer_id === customerId) {
        const next = { ...plan, ...payload };
        userPlans.set(userId, next);
        return next;
      }
    }
    return null;
  }
};

export const subscriptionEventRepository = {
  async insert(eventPayload) {
    subscriptionEvents.push({ ...eventPayload, created_at: new Date().toISOString() });
  },
  async all() {
    return subscriptionEvents;
  }
};

export const partsRepository = {
  async listApprovedActiveParts() {
    return Array.from(demoParts.values()).filter((part) => part.active && part.approved);
  },
  async getById(partId) {
    return demoParts.get(partId) || null;
  },
  seed(parts) {
    parts.forEach((part) => demoParts.set(part.id, part));
  }
};

export const supplierRepository = {
  async listApprovedForPart(partId) {
    return Array.from(demoSupplierProducts.values()).filter(
      (product) => product.part_id === partId && product.approved_supplier && product.in_stock
    );
  },
  async getById(id) {
    return demoSupplierProducts.get(id) || null;
  },
  seed(products) {
    products.forEach((product) => demoSupplierProducts.set(product.id, product));
  }
};

export const orderRepository = {
  async createOrder(order) {
    const id = order.id || `order_${orders.size + 1}`;
    const created = { ...order, id, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    orders.set(id, created);
    return created;
  },
  async getOrder(orderId) {
    return orders.get(orderId) || null;
  },
  async listOrdersByUserId(userId) {
    return Array.from(orders.values()).filter((order) => order.user_id === userId);
  },
  async updateOrder(orderId, patch) {
    const current = orders.get(orderId);
    if (!current) return null;
    const updated = { ...current, ...patch, updated_at: new Date().toISOString() };
    orders.set(orderId, updated);
    return updated;
  }
};

export const notificationRepository = {
  async insert(payload) {
    const id = `n_${notifications.size + 1}`;
    const row = { ...payload, id, created_at: new Date().toISOString(), read_at: null };
    notifications.set(id, row);
    return row;
  },
  async listByUserId(userId) {
    return Array.from(notifications.values()).filter((n) => n.user_id === userId);
  },
  async getById(notificationId) {
    return notifications.get(notificationId) || null;
  },
  async markRead(id) {
    const row = notifications.get(id);
    if (!row) return null;
    row.read_at = new Date().toISOString();
    notifications.set(id, row);
    return row;
  },
  async markAllRead(userId) {
    for (const row of notifications.values()) {
      if (row.user_id === userId) {
        row.read_at = new Date().toISOString();
      }
    }
    return true;
  },
  async countUnread(userId) {
    return Array.from(notifications.values()).filter((n) => n.user_id === userId && !n.read_at).length;
  }
};

export const deliveryRepository = {
  async insert(payload) {
    const id = `d_${deliveries.size + 1}`;
    const row = { ...payload, id, created_at: new Date().toISOString() };
    deliveries.set(id, row);
    return row;
  },
  async update(id, patch) {
    const row = deliveries.get(id);
    if (!row) return null;
    const updated = { ...row, ...patch };
    deliveries.set(id, updated);
    return updated;
  },
  async getById(id) {
    return deliveries.get(id) || null;
  },
  async findPendingByNotificationId(notificationId, channel = 'email') {
    return (
      Array.from(deliveries.values()).find(
        (row) => row.notification_id === notificationId && row.channel === channel && row.status === 'pending'
      ) || null
    );
  },
  async listPendingEmail(limit = 50) {
    return Array.from(deliveries.values())
      .filter((row) => row.channel === 'email' && row.status === 'pending')
      .slice(0, limit);
  }
};

export const preferencesRepository = {
  async getByUserId(userId) {
    return notificationPreferences.get(userId) || { in_app_enabled: true, email_enabled: false, disabled_types: [] };
  },
  seed(userId, prefs) {
    notificationPreferences.set(userId, prefs);
  }
};

export const careTaskRepository = {
  async listDueTasks() {
    return careTasks.filter((task) => task.due === true);
  },
  seed(tasks) {
    careTasks.push(...tasks);
  }
};

export const scanReminderRepository = {
  async listDueScanReminders() {
    return scanReminders.filter((scan) => scan.due === true);
  },
  seed(reminders) {
    scanReminders.push(...reminders);
  }
};

const guardianLinks = [];
const approvalRequests = [];
const guardianSettings = new Map();

export const guardianRepository = {
  async insert(payload) {
    const row = { ...payload, id: `gl_${guardianLinks.length + 1}`, created_at: new Date().toISOString() };
    guardianLinks.push(row);
    return row;
  },
  async listByChildUserId(childUserId) {
    return guardianLinks.filter((link) => link.child_user_id === childUserId);
  }
};

export const guardianSettingsRepository = {
  async getByUserId(userId) {
    return (
      guardianSettings.get(userId) || {
        child_mode: false,
        approval_policy: { manual_order: true, auto_order_enable: true, plan_change: true }
      }
    );
  },
  async updateByUserId(userId, patch) {
    const current = await this.getByUserId(userId);
    const next = { ...current, ...patch };
    guardianSettings.set(userId, next);
    return next;
  }
};

export const approvalRepository = {
  async insert(payload) {
    const row = {
      ...payload,
      id: `ar_${approvalRequests.length + 1}`,
      created_at: new Date().toISOString(),
      resolved_at: null,
      approved_by_email: null
    };
    approvalRequests.push(row);
    return row;
  },
  async update(id, patch) {
    const request = approvalRequests.find((row) => row.id === id);
    if (!request) return null;
    Object.assign(request, patch);
    return request;
  },
  async getLatestPendingByUserAndType(userId, type) {
    return (
      [...approvalRequests]
        .reverse()
        .find((row) => row.user_id === userId && row.type === type && row.status === 'pending') || null
    );
  },
  async listByUserId(userId) {
    return approvalRequests.filter((row) => row.user_id === userId);
  }
};

const profiles = new Map();
const accountRequests = [];
const supportRequests = [];

export const profileRepository = {
  async getByUserId(userId) {
    return (
      profiles.get(userId) || {
        user_id: userId,
        display_name: 'User',
        timezone: 'UTC',
        household_name: null,
        email: `${userId}@example.test`
      }
    );
  },
  async updateByUserId(userId, patch) {
    const current = await this.getByUserId(userId);
    const next = { ...current, ...patch };
    profiles.set(userId, next);
    return next;
  }
};

export const authRepository = {
  async requestPasswordReset(email) {
    return { sent: true, email };
  }
};

export const accountRequestRepository = {
  async insert(payload) {
    const row = { ...payload, id: `adr_${accountRequests.length + 1}`, created_at: new Date().toISOString() };
    accountRequests.push(row);
    return row;
  }
};

export const supportRepository = {
  async insert(payload) {
    const row = {
      ...payload,
      id: `sr_${supportRequests.length + 1}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    supportRequests.push(row);
    return row;
  },
  async listByUserId(userId) {
    return supportRequests.filter((row) => row.user_id === userId);
  }
};

// Stage 2.7 admin repository adapters
const userRoles = new Map();

partsRepository.listAll = async function listAllParts() {
  return Array.from(demoParts.values());
};
partsRepository.upsert = async function upsertPart(payload) {
  demoParts.set(payload.id, payload);
  return payload;
};
partsRepository.update = async function updatePart(partId, patch) {
  const current = demoParts.get(partId) || null;
  if (!current) return null;
  const updated = { ...current, ...patch };
  demoParts.set(partId, updated);
  return updated;
};

supplierRepository.listAll = async function listAllSuppliers() {
  return Array.from(demoSupplierProducts.values());
};
supplierRepository.upsert = async function upsertSupplier(payload) {
  demoSupplierProducts.set(payload.id, payload);
  return payload;
};
supplierRepository.update = async function updateSupplier(id, patch) {
  const current = demoSupplierProducts.get(id) || null;
  if (!current) return null;
  const updated = { ...current, ...patch };
  demoSupplierProducts.set(id, updated);
  return updated;
};

orderRepository.listAll = async function listAllOrders() {
  return Array.from(orders.values());
};

export const roleRepository = {
  async getByUserId(userId) {
    return userRoles.get(userId) || { user_id: userId, role: 'user' };
  },
  seed(userId, role) {
    userRoles.set(userId, { user_id: userId, role });
  }
};
