import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import PageHeader from '../components/common/PageHeader';
import AdminEditModal from '../components/common/AdminEditModal';
import ConfirmModal from '../components/common/ConfirmModal';
import Icon from '../components/common/Icon';

// The route id selects one event from the shared list.
export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = useAppStore(state => state.events.find(item => String(item.id) === id));
  const updateEvent = useAppStore(state => state.updateEvent);
  const deleteEvent = useAppStore(state => state.deleteEvent);
  const { role } = useAuth();
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!event) return <Card>Event not found. <Link to="/events">Browse events</Link></Card>;

  return <>
    <Link to="/events" className="back-link">← All events</Link>
    <PageHeader title={event.title} description="Something to look forward to, right in your neighborhood." eyebrow="LET’S GET TOGETHER">
      {role === 'Admin' && <div className="flex gap-2"><Button variant="outline" onClick={() => setEditing(true)}>Edit</Button><Button variant="outline" onClick={() => setConfirmDelete(true)}>Delete</Button></div>}
    </PageHeader>
    <Card><div className="event-detail-meta"><span><Icon name="events" />{new Date(`${event.date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span><span><Icon name="clock" />{event.time}</span><span><Icon name="pin" />{event.location}</span></div><h2 className="title-large mt-4">About this event</h2><p className="body-large mt-4">{event.description}</p><div className="card-actions"><span className="event-meta"><Icon name="community" />{event.interestedCount} neighbors interested</span><Link to="/events" className="btn btn-primary">View events & RSVP<Icon name="arrow" size={16} /></Link></div></Card>
    {editing && <AdminEditModal title="Edit event" values={{ title: event.title, date: event.date, time: event.time, location: event.location, description: event.description }} fields={[{ name: 'title', label: 'Event title' }, { name: 'date', label: 'Date', type: 'date' }, { name: 'time', label: 'Time', type: 'time' }, { name: 'location', label: 'Location' }, { name: 'description', label: 'Description', type: 'textarea' }]} onCancel={() => setEditing(false)} onSave={values => { updateEvent({ ...event, ...values }); setEditing(false); toast('Event updated'); }} />}
    {confirmDelete && <ConfirmModal title="Delete this event?" message={event.title} onCancel={() => setConfirmDelete(false)} onConfirm={() => { deleteEvent(event.id); toast('Event deleted'); navigate('/events'); }} />}
  </>;
}
