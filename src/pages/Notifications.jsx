import Card from '../components/common/Card';
import CategoryBadge from '../components/common/CategoryBadge';
import Button from '../components/common/Button';

export default function Notifications({ notifications, setNotifications }) {
  const markAsRead = (notificationId) => {
    setNotifications(notifications.map(notif => {
      if (notif.id === notificationId) {
        return { ...notif, read: true };
      }
      return notif;
    }));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div style={{ position: 'relative' }}>
      <div className="flex justify-between items-center mb-4" style={{ paddingTop: '16px' }}>
        <h2 className="display-large" style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          Notifications 
          {unreadCount > 0 && <span className="badge" style={{ backgroundColor: 'var(--md-error)', color: 'var(--md-on-error)', fontSize: '1rem' }}>{unreadCount}</span>}
        </h2>
        {unreadCount > 0 && (
          <Button variant="text" onClick={markAllAsRead}>
            Mark all read
          </Button>
        )}
      </div>

      <div>
        {notifications.length === 0 ? (
          <Card className="text-center">
            <p className="body-large text-on-surface-variant" style={{ padding: '24px 0' }}>You have no notifications.</p>
          </Card>
        ) : (
          notifications.map(notif => (
            <Card 
              key={notif.id} 
              interactive={!notif.read}
              style={{ 
                borderLeft: !notif.read ? '4px solid var(--md-primary)' : '4px solid transparent',
                backgroundColor: !notif.read ? 'var(--md-surface-container-high)' : 'var(--md-surface-container)'
              }}
              onClick={() => !notif.read && markAsRead(notif.id)}
            >
              <div className="flex justify-between items-center mb-2">
                <CategoryBadge category={notif.type} />
                <small className="label-medium text-on-surface-variant">{new Date(notif.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</small>
              </div>
              <h4 className="title-large mb-1" style={{ fontWeight: !notif.read ? '700' : '500' }}>
                {notif.title}
              </h4>
              <p className="body-medium text-on-surface-variant" style={{ margin: 0 }}>
                {notif.message}
              </p>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
