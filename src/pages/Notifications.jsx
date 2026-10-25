import { useState } from 'react';
import Card from '../components/common/Card';
import CategoryBadge from '../components/common/CategoryBadge';
import Button from '../components/common/Button';
import AdminEditModal from '../components/common/AdminEditModal';
import ConfirmModal from '../components/common/ConfirmModal';
import { useAppStore } from '../store/useAppStore';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/common/PageHeader';

export default function Notifications() {
  const notifications = useAppStore(state => state.notifications);
  const setNotifications = useAppStore(state => state.setNotifications);
  const toast = useToast();
  const { role } = useAuth();
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const markAsRead = (notificationId) => setNotifications(notifications.map(item => item.id === notificationId ? { ...item, read: true } : item));
  const markAllAsRead = () => { setNotifications(notifications.map(item => ({ ...item, read: true }))); toast('All notifications marked as read'); };
  const unreadCount = notifications.filter(item => !item.read).length;

  return <div style={{ position: 'relative' }}>
    <PageHeader title="You’re in the loop." description={unreadCount ? `You have ${unreadCount} unread ${unreadCount === 1 ? 'notification' : 'notifications'}. Here’s what’s new.` : 'You’re all caught up. Your neighborhood updates live here.'} eyebrow="NOTIFICATIONS">
      {unreadCount > 0 && <Button variant="text" onClick={markAllAsRead}>Mark all read</Button>}
    </PageHeader>
    {!notifications.length ? <Card className="text-center"><p className="body-large text-on-surface-variant" style={{ padding: '24px 0' }}>You have no notifications.</p></Card> : notifications.map(notification => (
      <Card key={notification.id} interactive={!notification.read} style={{ borderLeft: !notification.read ? '4px solid var(--md-primary)' : '4px solid transparent', backgroundColor: !notification.read ? 'var(--md-surface-container-high)' : 'var(--md-surface-container)' }} onClick={() => !notification.read && markAsRead(notification.id)}>
        <div className="flex justify-between items-center mb-2"><CategoryBadge category={notification.type} /><small className="label-medium text-on-surface-variant">{new Date(notification.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small></div>
        <h4 className="title-large mb-1" style={{ fontWeight: !notification.read ? '700' : '500' }}>{notification.title}</h4>
        <p className="body-medium text-on-surface-variant">{notification.message}</p>
        {role === 'Admin' && <div className="card-actions"><Button variant="outline" onClick={event => { event.stopPropagation(); setEditTarget(notification); }}>Edit</Button><Button variant="outline" onClick={event => { event.stopPropagation(); setDeleteTarget(notification); }}>Delete</Button></div>}
      </Card>
    ))}
    {editTarget && <AdminEditModal title="Edit notification" values={{ title: editTarget.title, message: editTarget.message, type: editTarget.type }} fields={[{ name: 'title', label: 'Title' }, { name: 'message', label: 'Message', type: 'textarea' }, { name: 'type', label: 'Type', type: 'select', options: ['Issue', 'Event', 'Community', 'Update', 'General'] }]} onCancel={() => setEditTarget(null)} onSave={values => { setNotifications(notifications.map(item => item.id === editTarget.id ? { ...item, ...values } : item)); setEditTarget(null); toast('Notification updated'); }} />}
    {deleteTarget && <ConfirmModal title="Delete this notification?" message={deleteTarget.title} onCancel={() => setDeleteTarget(null)} onConfirm={() => { setNotifications(notifications.filter(item => item.id !== deleteTarget.id)); setDeleteTarget(null); toast('Notification deleted'); }} />}
  </div>;
}
