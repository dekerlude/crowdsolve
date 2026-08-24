import { Link } from 'react-router-dom';
import { currentUser } from '../data/residents';
import { announcements } from '../data/announcements';
import { initialIssues } from '../data/issues';
import { events } from '../data/events';
import StatusBadge from '../components/common/StatusBadge';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

export default function Home() {
  const latestAnnouncement = announcements[0];
  const activeIssues = initialIssues.slice(0, 2); // Show top 2
  const nextEvent = events[0];

  return (
    <div style={{ position: 'relative' }}>
      {/* Decorative Blur Shapes */}
      <div className="bg-blur-shape" style={{ 
        width: '300px', height: '300px', 
        backgroundColor: 'var(--md-primary)', 
        top: '-100px', right: '-150px' 
      }}></div>
      <div className="bg-blur-shape" style={{ 
        width: '250px', height: '250px', 
        backgroundColor: 'var(--md-tertiary)', 
        top: '50px', left: '-100px' 
      }}></div>

      <div className="mb-4" style={{ position: 'relative', zIndex: 1, paddingTop: '24px' }}>
        <h2 className="display-large" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Hello, {currentUser.name.split(' ')[0]}! 👋</h2>
        <p className="body-large text-on-surface-variant">Welcome to CrowdSolve Community Dashboard.</p>
      </div>

      {latestAnnouncement && (
        <Card interactive={true} style={{ 
          borderLeft: '4px solid var(--md-tertiary)',
          backgroundColor: 'var(--md-surface-container)' 
        }}>
          <div className="flex justify-between items-center mb-2">
            <span className="badge" style={{ backgroundColor: '#FEE2E2', color: '#B91C1C' }}>
              Important Update
            </span>
            <small className="text-on-surface-variant">{new Date(latestAnnouncement.createdAt).toLocaleDateString()}</small>
          </div>
          <h3 className="title-large mb-2">{latestAnnouncement.title}</h3>
          <p className="body-medium">{latestAnnouncement.content}</p>
        </Card>
      )}

      <div className="mb-4">
        <h3 className="title-large mb-4">Quick Actions</h3>
        <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
          <Link to="/report-issue"><Button variant="primary">Report Issue</Button></Link>
          <Link to="/community"><Button variant="tonal">Create Post</Button></Link>
          <Link to="/events"><Button variant="outline">View Events</Button></Link>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="title-large">Active Issues</h3>
          <Link to="/issues" className="text-primary label-medium">View All</Link>
        </div>
        
        {activeIssues.map(issue => (
          <Card key={issue.id} interactive={true}>
            <div className="flex justify-between items-center mb-2">
              <h4 className="title-large" style={{ margin: 0, fontSize: '1.25rem' }}>{issue.title}</h4>
              <StatusBadge status={issue.status} />
            </div>
            <p className="body-medium text-on-surface-variant mb-4">{issue.location} • {issue.category}</p>
            <div className="flex items-center gap-4">
              <span className="label-medium text-on-surface-variant">👍 {issue.upvotes} upvotes</span>
              <span className="label-medium text-on-surface-variant">💬 {issue.comments} comments</span>
            </div>
          </Card>
        ))}
      </div>

      {nextEvent && (
        <div className="mb-4">
          <h3 className="title-large mb-4">Upcoming Event</h3>
          <Card interactive={true}>
            <div className="flex justify-between items-center mb-2">
              <h4 className="title-large" style={{ margin: 0, fontSize: '1.25rem' }}>{nextEvent.title}</h4>
              <span className="label-medium text-on-surface-variant">{nextEvent.date}</span>
            </div>
            <p className="body-medium mb-4">{nextEvent.location} • {nextEvent.time}</p>
            <div className="flex justify-between items-center">
              <span className="label-medium text-on-surface-variant">{nextEvent.interestedCount} interested</span>
              <Link to={`/events/${nextEvent.id}`}><Button variant="tonal">View Details</Button></Link>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
