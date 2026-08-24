import { useState } from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export default function Events({ events, setEvents }) {
  const [showForm, setShowForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: ''
  });

  const handleInterest = (eventId) => {
    setEvents(events.map(event => {
      if (event.id === eventId) {
        const isInterested = event.isInterested;
        return {
          ...event,
          isInterested: !isInterested,
          interestedCount: isInterested ? event.interestedCount - 1 : event.interestedCount + 1
        };
      }
      return event;
    }));
  };

  const handleChange = (e) => {
    setNewEvent({ ...newEvent, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newEvent.title.trim() || !newEvent.date.trim()) return;

    const eventToAdd = {
      ...newEvent,
      id: `event-${Date.now()}`,
      interestedCount: 0,
      isInterested: false
    };

    setEvents([eventToAdd, ...events]);
    setNewEvent({ title: '', date: '', time: '', location: '', description: '' });
    setShowForm(false);
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="flex justify-between items-center mb-4" style={{ paddingTop: '16px' }}>
        <h2 className="display-large" style={{ fontSize: '2.5rem' }}>Upcoming Events</h2>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Event'}
        </Button>
      </div>

      {showForm && (
        <Card style={{ marginBottom: '24px', border: '1px solid var(--md-primary)' }}>
          <h3 className="title-large mb-4">Create New Event</h3>
          <form onSubmit={handleSubmit}>
            <Input 
              label="Event Title" 
              name="title" 
              value={newEvent.title} 
              onChange={handleChange} 
              required 
            />
            <div className="flex gap-4">
              <div style={{ flex: 1 }}>
                <Input 
                  label="Date (e.g. Oct 25)" 
                  name="date" 
                  value={newEvent.date} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div style={{ flex: 1 }}>
                <Input 
                  label="Time" 
                  name="time" 
                  value={newEvent.time} 
                  onChange={handleChange} 
                  required 
                />
              </div>
            </div>
            <Input 
              label="Location" 
              name="location" 
              value={newEvent.location} 
              onChange={handleChange} 
              required 
            />
            <div className="md3-input-group">
              <label className="md3-input-label">Description</label>
              <textarea 
                className="md3-input" 
                name="description"
                rows="3" 
                style={{ height: 'auto', paddingTop: '16px' }}
                value={newEvent.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <div className="flex justify-end mt-4">
              <Button type="submit" variant="primary">Create Event</Button>
            </div>
          </form>
        </Card>
      )}

      <div>
        {events.length === 0 ? (
          <Card className="text-center">
            <p className="body-large text-on-surface-variant" style={{ padding: '24px 0' }}>No upcoming events at this time.</p>
          </Card>
        ) : (
          events.map(event => (
            <Card key={event.id} interactive={true}>
              <div className="flex justify-between items-center mb-2">
                <h3 className="title-large" style={{ margin: 0 }}>{event.title}</h3>
                <span className="label-medium text-on-surface-variant">{event.date}</span>
              </div>
              <p className="body-medium text-on-surface-variant mb-4">📍 {event.location} • ⏰ {event.time}</p>
              <p className="body-large mb-4">{event.description}</p>
              
              <div className="flex justify-between items-center" style={{ borderTop: '1px solid var(--md-outline)', paddingTop: '16px', opacity: 0.9 }}>
                <span className="label-medium text-on-surface-variant">
                  {event.interestedCount} interested
                </span>
                <Button 
                  variant={event.isInterested ? 'primary' : 'outline'}
                  onClick={() => handleInterest(event.id)}
                >
                  {event.isInterested ? '✓ Interested' : 'I\'m Interested'}
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
