import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import AdminEditModal from '../components/common/AdminEditModal';
import ConfirmModal from '../components/common/ConfirmModal';
import { useAppStore } from '../store/useAppStore';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/common/PageHeader';
import Icon from '../components/common/Icon';

const emptyEvent = { title: '', date: '', time: '', location: '', description: '' };

// RSVPs are stored per user; only admins can create or manage events.
export default function Events() {
  const events = useAppStore(state => state.events);
  const setEvents = useAppStore(state => state.setEvents);
  const updateEvent = useAppStore(state => state.updateEvent);
  const deleteEvent = useAppStore(state => state.deleteEvent);
  const toast = useToast();
  const { user, role } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [newEvent, setNewEvent] = useState(emptyEvent);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleInterest = (eventId) => {
    setEvents(events.map(event => {
      if (event.id !== eventId) return event;
      const interestedBy = event.isInterestedBy || (event.isInterested ? ['user-001'] : []);
      const isInterested = interestedBy.includes(user.id);
      return { ...event, isInterested: !isInterested, isInterestedBy: isInterested ? interestedBy.filter(id => id !== user.id) : [...interestedBy, user.id], interestedCount: event.interestedCount + (isInterested ? -1 : 1) };
    }));
    toast('Your event RSVP was updated');
  };

  const handleChange = (event) => setNewEvent({ ...newEvent, [event.target.name]: event.target.value });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (role !== 'Admin') return;
    if (!newEvent.title.trim() || !newEvent.date.trim()) return;
    setEvents([{ ...newEvent, id: `event-${Date.now()}`, interestedCount: 0, isInterested: false, isInterestedBy: [] }, ...events]);
    setNewEvent(emptyEvent);
    setShowForm(false);
    toast('Event created');
  };

  return <div style={{ position: 'relative' }}>
    <PageHeader title="Good times, close to home." description="Meet up, join in, and make a few memories with your neighbors." eyebrow="COMMUNITY EVENTS">
      {role === 'Admin' && <Button variant="primary" onClick={() => setShowForm(!showForm)}><Icon name={showForm ? 'close' : 'plus'} size={17} />{showForm ? 'Cancel' : 'Add event'}</Button>}
    </PageHeader>
    {role === 'Admin' && showForm && <Card style={{ marginBottom: '24px', border: '1px solid var(--md-primary)' }}>
      <h3 className="title-large mb-4">Create New Event</h3>
      <form onSubmit={handleSubmit}>
        <Input label="Event Title" name="title" value={newEvent.title} onChange={handleChange} required />
        <div className="flex gap-4"><div style={{ flex: 1 }}><Input label="Date" type="date" name="date" value={newEvent.date} onChange={handleChange} required /></div><div style={{ flex: 1 }}><Input label="Time" type="time" name="time" value={newEvent.time} onChange={handleChange} required /></div></div>
        <Input label="Location" name="location" value={newEvent.location} onChange={handleChange} required />
        <div className="md3-input-group"><label className="md3-input-label">Description</label><textarea className="md3-input" name="description" rows="3" value={newEvent.description} onChange={handleChange} required /></div>
        <div className="flex justify-end mt-4"><Button type="submit" variant="primary">Create Event</Button></div>
      </form>
    </Card>}
    <div className="events-grid">
      {!events.length ? <Card className="text-center"><p className="body-large text-on-surface-variant" style={{ padding: '24px 0' }}>No upcoming events at this time.</p></Card> : [...events].sort((a, b) => a.date.localeCompare(b.date)).map(event => {
        const interested = (event.isInterestedBy || (event.isInterested ? ['user-001'] : [])).includes(user.id);
        return <Card key={event.id} className="event-list-card">
          <div className="event-card-top"><span className="event-date-tile"><strong>{new Date(`${event.date}T00:00:00`).getDate()}</strong><span>{new Date(`${event.date}T00:00:00`).toLocaleDateString('en-IN', { month: 'short' })}</span></span><Icon name="events" size={25} /></div>
          <div className="flex justify-between items-center mb-2"><Link to={`/events/${event.id}`} className="title-large">{event.title}</Link></div>
          <p className="event-meta"><Icon name="pin" size={14} />{event.location}<span>·</span><Icon name="clock" size={14} />{event.time}</p>
          <p className="body-large mb-4">{event.description}</p>
          <div className="card-actions">
            <span className="label-medium text-on-surface-variant">{event.interestedCount} interested</span>
            <Button variant={interested ? 'primary' : 'outline'} onClick={() => handleInterest(event.id)}>{interested ? '✓ Interested' : 'I\'m Interested'}</Button>
            {role === 'Admin' && <><Button variant="outline" onClick={() => setEditTarget(event)}>Edit</Button><Button variant="outline" onClick={() => setDeleteTarget(event)}>Delete</Button></>}
          </div>
        </Card>;
      })}
    </div>
    {editTarget && <AdminEditModal title="Edit event" values={{ title: editTarget.title, date: editTarget.date, time: editTarget.time, location: editTarget.location, description: editTarget.description }} fields={[{ name: 'title', label: 'Event title' }, { name: 'date', label: 'Date', type: 'date' }, { name: 'time', label: 'Time', type: 'time' }, { name: 'location', label: 'Location' }, { name: 'description', label: 'Description', type: 'textarea' }]} onCancel={() => setEditTarget(null)} onSave={values => { updateEvent({ ...editTarget, ...values }); setEditTarget(null); toast('Event updated'); }} />}
    {deleteTarget && <ConfirmModal title="Delete this event?" message={deleteTarget.title} onCancel={() => setDeleteTarget(null)} onConfirm={() => { deleteEvent(deleteTarget.id); setDeleteTarget(null); toast('Event deleted'); }} />}
  </div>;
}
