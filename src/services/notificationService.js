import api from "./api";

class NotificationService {
  async getNotifications({
    page = 1,
    limit = 20,
  } = {}) {
    try {
      const response = await api.get(
        `/notifications?page=${page}&limit=${limit}`
      );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          success: false,
          message:
            "Failed to fetch notifications",
        }
      );
    }
  }

  async getUnreadCount() {
    try {
      const response =
        await this.getNotifications({
          page: 1,
          limit: 1,
        });

      return response.unreadCount || 0;
    } catch (error) {
      throw error;
    }
  }

  async markAsRead(notificationId) {
    try {
      const response = await api.patch(
        `/notifications/${notificationId}/read`
      );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          success: false,
          message:
            "Failed to mark notification as read",
        }
      );
    }
  }

  async markAllAsRead() {
    try {
      const response = await api.patch(
        "/notifications/read-all"
      );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          success: false,
          message:
            "Failed to mark notifications as read",
        }
      );
    }
  }

  async deleteNotification(
    notificationId
  ) {
    try {
      const response = await api.delete(
        `/notifications/${notificationId}`
      );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          success: false,
          message:
            "Failed to delete notification",
        }
      );
    }
  }
}

export default new NotificationService();