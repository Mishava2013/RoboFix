export function createDataExportService({ profileRepository, orderRepository, notificationRepository }) {
  return {
    async exportUserData(userId) {
      const [profile, orders, notifications] = await Promise.all([
        profileRepository.getByUserId(userId),
        orderRepository.listOrdersByUserId(userId),
        notificationRepository.listByUserId(userId)
      ]);

      return {
        exported_at: new Date().toISOString(),
        user_id: userId,
        profile,
        orders,
        notifications
      };
    }
  };
}
