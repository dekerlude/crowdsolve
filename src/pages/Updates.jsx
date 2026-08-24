import { useState } from 'react';
import { currentUser } from '../data/residents';
import Card from '../components/common/Card';
import CategoryBadge from '../components/common/CategoryBadge';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export default function Updates({ announcements, setAnnouncements }) {
  const [showForm, setShowForm] = useState(false);
  const [newUpdate, setNewUpdate] = useState({
    title: '',
    category: 'General',
    content: '',
    priority: 'Normal'
  });

  const handleChange = (e) => {
    setNewUpdate({ ...newUpdate, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newUpdate.title.trim() || !newUpdate.content.trim()) return;

    const updateToAdd = {
      ...newUpdate,
      id: `announcement-${Date.now()}`,
      publisher: currentUser.name,
      createdAt: new Date().toISOString()
    };

    setAnnouncements([updateToAdd, ...announcements]);
    setNewUpdate({ title: '', category: 'General', content: '', priority: 'Normal' });
    setShowForm(false);
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="flex justify-between items-center mb-4" style={{ paddingTop: '16px' }}>
        <h2 className="display-large" style={{ fontSize: '2.5rem' }}>Official Updates</h2>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Post Update'}
        </Button>
      </div>

      {showForm && (
        <Card style={{ marginBottom: '24px', border: '1px solid var(--md-primary)' }}>
          <h3 className="title-large mb-4">Post Official Update</h3>
          <form onSubmit={handleSubmit}>
            <Input 
              label="Update Title" 
              name="title" 
              value={newUpdate.title} 
              onChange={handleChange} 
              required 
            />
            
            <div className="flex gap-4">
              <div className="md3-input-group" style={{ flex: 1 }}>
                <label className="md3-input-label">Category</label>
                <select 
                  className="md3-input" 
                  name="category"
                  value={newUpdate.category} 
                  onChange={handleChange}
                >
                  <option value="General">General</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Security">Security</option>
                  <option value="Event">Event</option>
                </select>
              </div>
              <div className="md3-input-group" style={{ flex: 1 }}>
                <label className="md3-input-label">Priority</label>
                <select 
                  className="md3-input" 
                  name="priority"
                  value={newUpdate.priority} 
                  onChange={handleChange}
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Important">Important</option>
                </select>
              </div>
            </div>

            <div className="md3-input-group">
              <label className="md3-input-label">Content</label>
              <textarea 
                className="md3-input" 
                name="content"
                rows="4" 
                style={{ height: 'auto', paddingTop: '16px' }}
                value={newUpdate.content}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <div className="flex justify-end mt-4">
              <Button type="submit" variant="primary">Publish Update</Button>
            </div>
          </form>
        </Card>
      )}

      <div>
        {announcements.length === 0 ? (
          <Card className="text-center">
            <p className="body-large text-on-surface-variant" style={{ padding: '24px 0' }}>No official updates at this time.</p>
          </Card>
        ) : (
          announcements.map(update => (
            <Card key={update.id} interactive={true} style={{ 
              borderLeft: update.priority === 'High' || update.priority === 'Important' ? '4px solid var(--md-tertiary)' : '4px solid var(--md-primary)' 
            }}>
              <div className="flex justify-between items-center mb-4">
                <CategoryBadge category={update.category} />
                <small className="label-medium text-on-surface-variant">{new Date(update.createdAt).toLocaleDateString()}</small>
              </div>
              <h3 className="title-large mb-2">{update.title}</h3>
              <p className="body-large mb-4">{update.content}</p>
              
              <div className="flex justify-between items-center" style={{ borderTop: '1px solid var(--md-outline)', paddingTop: '16px', opacity: 0.8 }}>
                <span className="label-medium text-on-surface-variant">
                  <strong>Publisher:</strong> {update.publisher}
                </span>
                {(update.priority === 'High' || update.priority === 'Important') && (
                  <span className="badge" style={{ backgroundColor: '#FEE2E2', color: '#B91C1C' }}>
                    Important
                  </span>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
