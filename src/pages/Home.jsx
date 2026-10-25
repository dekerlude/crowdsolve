import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/common/Icon';
import StatusBadge from '../components/common/StatusBadge';

const relativeTime = (date, now) => {
  const seconds = Math.max(0, Math.floor((now - new Date(date)) / 1000));
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? 'Yesterday' : `${days}d ago`;
};

export default function Home() {
  const issues = useAppStore(state => state.issues);
  const posts = useAppStore(state => state.posts);
  const events = useAppStore(state => state.events);
  const announcements = useAppStore(state => state.announcements);
  const notifications = useAppStore(state => state.notifications);
  const { user } = useAuth();
  const [weather, setWeather] = useState(null);
  const [weatherStatus, setWeatherStatus] = useState('loading');
  const [weatherRetry, setWeatherRetry] = useState(0);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setWeatherStatus('loading');
    fetch('https://api.open-meteo.com/v1/forecast?latitude=30.48&longitude=76.59&current=temperature_2m,weather_code', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Weather unavailable');
        return response.json();
      })
      .then(data => {
        if (!data.current) throw new Error('Weather unavailable');
        setWeather(data.current);
        setWeatherStatus('ready');
      })
      .catch(error => { if (error.name !== 'AbortError') setWeatherStatus('error'); });
    return () => controller.abort();
  }, [weatherRetry]);

  const upcomingEvents = [...events]
    .filter(event => new Date(`${event.date}T${event.time || '23:59'}`) >= new Date())
    .sort((a, b) => a.date.localeCompare(b.date));
  const nextEvent = upcomingEvents[0];
  const latestIssues = [...issues].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);
  const resolved = issues.filter(issue => issue.status === 'Resolved').length;
  const openIssues = issues.filter(issue => issue.status !== 'Resolved');
  const highPriority = openIssues.filter(issue => issue.severity === 'High').length;
  const unreadNotifications = notifications.filter(item => !item.read).length;
  const daysToNextEvent = nextEvent
    ? Math.max(0, Math.ceil((new Date(`${nextEvent.date}T${nextEvent.time || '23:59'}`) - now) / 86400000))
    : null;
  const liveActivity = [
    ...issues.map(issue => ({
      id: `issue-${issue.id}`,
      title: issue.title,
      detail: `${issue.status} · ${issue.location}`,
      time: issue.createdAt,
      icon: 'issues',
      to: `/issues/${issue.id}`,
    })),
    ...posts.map(post => ({
      id: `post-${post.id}`,
      title: `${post.authorName} shared a post`,
      detail: post.content,
      time: post.createdAt,
      icon: 'community',
      to: '/community',
    })),
    ...announcements.map(update => ({
      id: `update-${update.id}`,
      title: update.title,
      detail: 'Official community update',
      time: update.createdAt,
      icon: 'updates',
      to: '/updates',
    })),
  ].filter(item => item.time).sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 4);
  const stats = [
    { label: 'Open issues', value: issues.length - resolved, note: 'Let’s get them sorted', icon: 'issues', color: 'orange', to: '/issues' },
    { label: 'Issues resolved', value: resolved, note: 'Progress we made together', icon: 'check', color: 'green', to: '/issues' },
    { label: 'Community posts', value: posts.length, note: 'Conversations that connect', icon: 'community', color: 'blue', to: '/community' },
    { label: 'Upcoming events', value: upcomingEvents.length, note: 'Something to look forward to', icon: 'events', color: 'violet', to: '/events' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">A LITTLE MORE CONNECTED, EVERY DAY</p>
          <h1>Good to see you, {user?.name?.split(' ')[0] || 'neighbor'}<span className="accent-text">.</span></h1>
          <p>Here’s what’s happening in your neighborhood.</p>
        </div>
        <span className="community-location"><Icon name="pin" size={15} />Rajpura, Punjab</span>
      </div>

      <section className="live-overview" aria-labelledby="live-overview-title">
        <div className="live-summary">
          <div className="live-summary-top">
            <span className="live-label"><span className="live-pulse" />Live neighborhood overview</span>
            <time dateTime={now.toISOString()}>{now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' })} IST</time>
          </div>
          <h2 id="live-overview-title">Everything that needs attention, in one place.</h2>
          <p>Updates appear here as residents report issues, join conversations, and respond to community plans.</p>
          <div className="live-metrics">
            <Link to="/issues"><span>Open requests</span><strong>{openIssues.length}</strong><small>{highPriority} high priority</small></Link>
            <Link to="/notifications"><span>Unread alerts</span><strong>{unreadNotifications}</strong><small>{unreadNotifications ? 'Waiting for you' : 'You are caught up'}</small></Link>
            <Link to={nextEvent ? `/events/${nextEvent.id}` : '/events'}><span>Next event</span><strong>{daysToNextEvent === null ? '—' : daysToNextEvent}</strong><small>{daysToNextEvent === null ? 'No event scheduled' : daysToNextEvent === 0 ? 'Happening today' : `${daysToNextEvent} ${daysToNextEvent === 1 ? 'day' : 'days'} away`}</small></Link>
          </div>
          <div className="live-actions">
            <Link to="/report-issue" className="btn btn-primary"><Icon name="plus" size={17} />Report an issue</Link>
            <Link to="/community" className="btn live-secondary"><Icon name="community" size={17} />Share an update</Link>
          </div>
        </div>
        <div className="activity-stream">
          <div className="activity-stream-heading"><div><span className="eyebrow">REAL-TIME APP ACTIVITY</span><h3>Latest in Rajpura</h3></div><span className="sync-state"><Icon name="clock" size={14} />Auto-updating</span></div>
          <div className="activity-stream-list">
            {liveActivity.map(item => (
              <Link to={item.to} className="activity-item" key={item.id}>
                <span className={`activity-icon ${item.icon}`}><Icon name={item.icon} size={17} /></span>
                <span className="activity-copy"><strong>{item.title}</strong><small>{item.detail}</small></span>
                <time dateTime={item.time}>{relativeTime(item.time, now)}</time>
              </Link>
            ))}
            {!liveActivity.length && <div className="activity-empty"><Icon name="check" size={22} /><span>No new activity yet.</span></div>}
          </div>
          <Link to="/notifications" className="activity-footer">Open notification center<Icon name="arrow" size={16} /></Link>
        </div>
      </section>

      <section className="stats-grid" aria-label="Community at a glance">
        {stats.map(stat => (
          <Link to={stat.to} className="stat-card" key={stat.label}>
            <div className="stat-top"><span>{stat.label}</span><span className={`stat-icon ${stat.color}`}><Icon name={stat.icon} size={20} /></span></div>
            <strong className="stat-value">{stat.value.toString().padStart(2, '0')}</strong>
            <span className="stat-note">{stat.note}</span>
          </Link>
        ))}
      </section>

      <div className="dashboard-columns">
        <div className="dashboard-main">
          <section className="dashboard-panel">
            <div className="section-heading">
              <div><h2>Neighborhood issues</h2><p>A little attention can make a big difference.</p></div>
              <Link to="/issues" className="text-link">View all<Icon name="arrow" size={16} /></Link>
            </div>
            <div className="issue-list">
              {latestIssues.map(issue => (
                <Link to={`/issues/${issue.id}`} key={issue.id} className="dashboard-issue">
                  <span className="issue-symbol"><Icon name={issue.category === 'Water' ? 'cloud' : issue.category === 'Security' ? 'shield' : 'issues'} size={21} /></span>
                  <div className="issue-summary"><h3>{issue.title}</h3><p><Icon name="pin" size={12} />{issue.location}<span>·</span>{issue.category}</p>
                    <div className="issue-engagement"><span><Icon name="up" size={13} />{issue.upvotes} upvotes</span><span><Icon name="chat" size={13} />{issue.commentList?.length || 0} comments</span></div>
                  </div>
                  <StatusBadge status={issue.status} />
                  <Icon name="chevron" size={16} className="row-arrow" />
                </Link>
              ))}
              {!latestIssues.length && <div className="empty-state"><Icon name="check" size={30} /><h3>All clear for now</h3><p>New neighborhood reports will appear here.</p></div>}
            </div>
            <Link to="/report-issue" className="panel-footer-link"><Icon name="plus" size={16} />Spotted something? Report an issue<Icon name="arrow" size={16} /></Link>
          </section>

          {announcements[0] && (
            <section className="announcement-panel">
              <span className="announcement-icon"><Icon name="updates" size={23} /></span>
              <div><span className="eyebrow">FROM THE COMMUNITY DESK</span><h3>{announcements[0].title}</h3><p>{announcements[0].content}</p><Link to="/updates" className="text-link">All official updates<Icon name="arrow" size={16} /></Link></div>
            </section>
          )}
        </div>

        <div className="dashboard-aside">
          <section className="weather-panel" aria-label="Rajpura weather">
            <div className="weather-heading"><span><Icon name="pin" size={15} />Rajpura</span><small>LOCAL WEATHER</small></div>
            <div className="weather-main"><div><strong>{weatherStatus === 'ready' ? Math.round(weather.temperature_2m) : '—'}<sup>°C</sup></strong><p>{weatherStatus === 'ready' ? 'Current temperature' : weatherStatus === 'loading' ? 'Checking conditions…' : 'Weather unavailable'}</p></div><span className="weather-sun"><Icon name={weather?.weather_code > 2 ? 'cloud' : 'sun'} size={54} /></span></div>
            <div className="weather-footer">{weatherStatus === 'error' ? <button onClick={() => setWeatherRetry(weatherRetry + 1)}>Try again</button> : <span>Weather in your corner of the world</span>}<small>Open-Meteo</small></div>
          </section>

          <section className="dashboard-panel event-panel">
            <div className="section-heading"><h2>Coming up next</h2><Icon name="events" size={18} /></div>
            {nextEvent ? (
              <div className="event-preview">
                <div className="event-date-tile"><strong>{new Date(`${nextEvent.date}T00:00:00`).getDate()}</strong><span>{new Date(`${nextEvent.date}T00:00:00`).toLocaleDateString('en-IN', { month: 'short' })}</span><span className="event-date-line" /></div>
                <span className="eyebrow">SAVE THE DATE</span>
                <h3>{nextEvent.title}</h3>
                <p className="event-location"><Icon name="pin" size={14} />{nextEvent.location}</p>
                <p className="event-location"><Icon name="clock" size={14} />{nextEvent.time}</p>
                <div className="event-interest"><Icon name="community" size={18} /><span>{nextEvent.interestedCount} neighbors interested</span></div>
                <Link to={`/events/${nextEvent.id}`} className="btn btn-outline full-width">View event<Icon name="arrow" size={16} /></Link>
              </div>
            ) : <div className="empty-state"><Icon name="events" size={28} /><p>No upcoming events yet.</p><Link to="/events" className="text-link">Plan something together</Link></div>}
          </section>
          <Link to="/polls" className="poll-invite"><span className="stat-icon violet"><Icon name="polls" /></span><div><strong>Your voice matters</strong><p>Have a say in community decisions.</p></div><Icon name="arrow" size={18} /></Link>
        </div>
      </div>
      <footer className="dashboard-footer"><span>CrowdSolve · Made for better neighborhoods</span><span><Icon name="heart" size={13} />A little kindness goes a long way.</span></footer>
    </div>
  );
}

