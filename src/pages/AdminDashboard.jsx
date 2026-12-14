import { Link } from 'react-router-dom';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useAppStore } from '../store/useAppStore';
import Card from '../components/common/Card';
import PageHeader from '../components/common/PageHeader';
import Icon from '../components/common/Icon';

// Build the summary and chart from current issue data.
export default function AdminDashboard() {
  const issues = useAppStore(state => state.issues);
  const posts = useAppStore(state => state.posts);
  const events = useAppStore(state => state.events);
  const polls = useAppStore(state => state.polls);
  const announcements = useAppStore(state => state.announcements);
  const notifications = useAppStore(state => state.notifications);
  const categories = ['Water', 'Electricity', 'Maintenance', 'Cleanliness', 'Security', 'Parking', 'Other'];
  const chartData = categories.map(category => ({ category, issues: issues.filter(issue => issue.category === category).length }));
  const controls = [
    { label: 'Issues', count: issues.length, to: '/issues', icon: 'issues' },
    { label: 'Posts & comments', count: posts.length, to: '/community', icon: 'community' },
    { label: 'Events', count: events.length, to: '/events', icon: 'events' },
    { label: 'Polls', count: polls.length, to: '/polls', icon: 'polls' },
    { label: 'Official updates', count: announcements.length, to: '/updates', icon: 'updates' },
    { label: 'Notifications', count: notifications.length, to: '/notifications', icon: 'bell' }
  ];

  return <>
    <PageHeader title="Admin control center." description="Edit, moderate, or remove community content from one place." eyebrow="FULL ADMIN ACCESS" />
    <div className="admin-control-grid">
      {controls.map(control => <Link to={control.to} key={control.to} className="admin-control-card"><span><Icon name={control.icon} size={20} /></span><div><strong>{control.label}</strong><small>{control.count} records</small></div><Icon name="arrow" size={16} /></Link>)}
    </div>
    <Card><h3 className="title-large mb-4">Issues by category</h3><div style={{ width: '100%', height: 300 }}><ResponsiveContainer><BarChart data={chartData}><XAxis dataKey="category" stroke="var(--md-on-surface-variant)" /><YAxis allowDecimals={false} stroke="var(--md-on-surface-variant)" /><Tooltip contentStyle={{ background: 'var(--md-surface-container)', borderColor: 'var(--md-outline)', color: 'var(--md-on-background)', borderRadius: 10 }} cursor={{ fill: 'var(--md-secondary-container)' }} /><Bar dataKey="issues" fill="var(--color-terracotta)" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div></Card>
  </>;
}
