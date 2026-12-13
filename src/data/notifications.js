export const initialNotifications = [
  {
    id: "notification-001",
    type: "issue",
    title: "Issue Updated",
    message: "Your reported water leakage is now In Progress.",
    read: false,
    createdAt: "2026-08-20T18:00:00"
  },
  {
    id: "notification-002",
    type: "update",
    title: "New Announcement",
    message: "Scheduled Power Maintenance for this Saturday.",
    read: true,
    createdAt: "2026-08-20T12:05:00"
  },
  {
    id: "notification-003",
    type: "community",
    title: "New Post",
    message: "Aarti Sharma found a set of keys.",
    read: true,
    createdAt: "2026-08-20T14:25:00"
  }
];

export const isNotificationRead = (notification, userId) =>
  notification.readBy ? notification.readBy.includes(userId) : Boolean(notification.read && userId === 'user-001');
