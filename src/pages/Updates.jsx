import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAppStore } from '../store/useAppStore';
import { useToast } from '../context/ToastContext';
import Card from '../components/common/Card';
import CategoryBadge from '../components/common/CategoryBadge';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import AdminEditModal from '../components/common/AdminEditModal';
import ConfirmModal from '../components/common/ConfirmModal';
import PageHeader from '../components/common/PageHeader';

const categories = ['General', 'Maintenance', 'Security', 'Event', 'Electricity'];
const emptyUpdate = { title: '', category: 'General', content: '', priority: 'Normal' };

// Residents read announcements; admins can publish and edit them.
export default function Updates() {
  const announcements = useAppStore(state => state.announcements);
  const setAnnouncements = useAppStore(state => state.setAnnouncements);
  const updateAnnouncement = useAppStore(state => state.updateAnnouncement);
  const deleteAnnouncement = useAppStore(state => state.deleteAnnouncement);
  const { user, role } = useAuth();
  const toast = useToast();
  const [showForm, setShowForm] = useState(false);
  const [newUpdate, setNewUpdate] = useState(emptyUpdate);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleChange = (event) => setNewUpdate({ ...newUpdate, [event.target.name]: event.target.value });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!newUpdate.title.trim() || !newUpdate.content.trim()) return;
    setAnnouncements([{ ...newUpdate, id: `announcement-${Date.now()}`, publisher: user.name, createdAt: new Date().toISOString() }, ...announcements]);
    setNewUpdate(emptyUpdate);
    setShowForm(false);
    toast('Official update published');
  };

  return <div style={{ position: 'relative' }}>
    <PageHeader title="From the community desk." description="The latest announcements, important notices, and plans for our neighborhood." eyebrow="OFFICIAL UPDATES">
      {role === 'Admin' && <Button variant="primary" onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancel' : 'Post Update'}</Button>}
    </PageHeader>
    {showForm && <Card style={{ marginBottom: '24px', border: '1px solid var(--md-primary)' }}>
      <h3 className="title-large mb-4">Post Official Update</h3>
      <form onSubmit={handleSubmit}>
        <Input label="Update Title" name="title" value={newUpdate.title} onChange={handleChange} required />
        <div className="flex gap-4"><div className="md3-input-group" style={{ flex: 1 }}><label className="md3-input-label">Category</label><select className="md3-input" name="category" value={newUpdate.category} onChange={handleChange}>{categories.map(category => <option key={category}>{category}</option>)}</select></div><div className="md3-input-group" style={{ flex: 1 }}><label className="md3-input-label">Priority</label><select className="md3-input" name="priority" value={newUpdate.priority} onChange={handleChange}><option>Normal</option><option>High</option><option>Important</option></select></div></div>
        <div className="md3-input-group"><label className="md3-input-label">Content</label><textarea className="md3-input" name="content" rows="4" value={newUpdate.content} onChange={handleChange} required /></div>
        <div className="flex justify-end mt-4"><Button type="submit" variant="primary">Publish Update</Button></div>
      </form>
    </Card>}
    {!announcements.length ? <Card className="text-center"><p className="body-large text-on-surface-variant" style={{ padding: '24px 0' }}>No official updates at this time.</p></Card> : announcements.map(update => (
      <Card key={update.id} interactive style={{ borderLeft: update.priority === 'High' || update.priority === 'Important' ? '4px solid var(--md-tertiary)' : '4px solid var(--md-primary)' }}>
        <div className="flex justify-between items-center mb-4"><CategoryBadge category={update.category} /><small className="label-medium text-on-surface-variant">{new Date(update.createdAt).toLocaleDateString()}</small></div>
        <h3 className="title-large mb-2">{update.title}</h3>
        <p className="body-large mb-4">{update.content}</p>
        <div className="flex justify-between items-center admin-content-footer"><span className="label-medium text-on-surface-variant"><strong>Publisher:</strong> {update.publisher}</span><div className="flex gap-2 items-center">{(update.priority === 'High' || update.priority === 'Important') && <span className="badge" style={{ backgroundColor: '#FEE2E2', color: '#B91C1C' }}>Important</span>}{role === 'Admin' && <><Button variant="outline" onClick={() => setEditTarget(update)}>Edit</Button><Button variant="outline" onClick={() => setDeleteTarget(update)}>Delete</Button></>}</div></div>
      </Card>
    ))}
    {editTarget && <AdminEditModal title="Edit official update" values={{ title: editTarget.title, category: editTarget.category, priority: editTarget.priority, content: editTarget.content }} fields={[{ name: 'title', label: 'Title' }, { name: 'category', label: 'Category', type: 'select', options: categories }, { name: 'priority', label: 'Priority', type: 'select', options: ['Normal', 'High', 'Important'] }, { name: 'content', label: 'Content', type: 'textarea' }]} onCancel={() => setEditTarget(null)} onSave={values => { updateAnnouncement({ ...editTarget, ...values }); setEditTarget(null); toast('Official update edited'); }} />}
    {deleteTarget && <ConfirmModal title="Delete this update?" message={deleteTarget.title} onCancel={() => setDeleteTarget(null)} onConfirm={() => { deleteAnnouncement(deleteTarget.id); setDeleteTarget(null); toast('Official update deleted'); }} />}
  </div>;
}
