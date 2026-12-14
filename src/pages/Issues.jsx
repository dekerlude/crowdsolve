import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import useDebounce from '../hooks/useDebounce';
import ConfirmModal from '../components/common/ConfirmModal';
import AdminEditModal from '../components/common/AdminEditModal';
import StatusBadge from '../components/common/StatusBadge';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import PageHeader from '../components/common/PageHeader';
import Icon from '../components/common/Icon';

const issueCategories = ['Water', 'Electricity', 'Maintenance', 'Cleanliness', 'Security', 'Parking', 'Other'];

// Filter and sort the shared issues without changing the original list.
export default function Issues() {
  const issues = useAppStore(state => state.issues);
  const updateIssue = useAppStore(state => state.updateIssue);
  const deleteIssue = useAppStore(state => state.deleteIssue);
  const { user, role } = useAuth();
  const toast = useToast();
  const [category, setCategory] = useState('All');
  const [tab, setTab] = useState('All');
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState('');
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const query = useDebounce(search);

  const visible = useMemo(() => issues.filter(issue => {
    const matchesText = `${issue.title} ${issue.description} ${issue.location}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'All' || issue.category === category;
    const matchesTab = tab === 'All' || (tab === 'My Issues' && issue.reportedBy === user.id) || (tab === 'Resolved' && issue.status === 'Resolved');
    return matchesText && matchesCategory && matchesTab;
  }).sort((a, b) => sort === 'popular' ? b.upvotes - a.upvotes : new Date(b.createdAt) - new Date(a.createdAt)), [issues, query, category, tab, sort, user]);

  const upvote = async (issue) => {
    const voters = issue.upvotedBy || [];
    const already = voters.includes(user.id);
    await updateIssue({ ...issue, upvotedBy: already ? voters.filter(id => id !== user.id) : [...voters, user.id], upvotes: Math.max(0, issue.upvotes + (already ? -1 : 1)) });
    toast(already ? 'Upvote removed' : 'Issue upvoted');
  };

  return <>
    <PageHeader title="A little care. A better community." description="Report a concern, support your neighbors, and follow the progress together." eyebrow="NEIGHBORHOOD ISSUES"><Link to="/report-issue" className="btn btn-primary"><Icon name="plus" size={17} />Report an issue</Link></PageHeader>
    <div className="tabs" aria-label="Issue views">{['All', 'My Issues', 'Resolved'].map(name => <button key={name} className={tab === name ? 'active' : ''} aria-pressed={tab === name} onClick={() => setTab(name)}>{name === 'All' ? 'All issues' : name}</button>)}</div>
    <div className="filter-controls mb-4"><input className="md3-input" aria-label="Search issues" placeholder="Search issues" value={search} onChange={event => setSearch(event.target.value)} /><select className="md3-input" aria-label="Filter by category" value={category} onChange={event => setCategory(event.target.value)}>{['All', ...issueCategories].map(value => <option key={value}>{value}</option>)}</select><select className="md3-input" aria-label="Sort issues" value={sort} onChange={event => setSort(event.target.value)}><option value="newest">Newest first</option><option value="popular">Most upvoted</option></select></div>
    <div className="results-label"><span>{visible.length} {visible.length === 1 ? 'issue' : 'issues'} in your neighborhood</span><span>{sort === 'newest' ? 'Latest first' : 'Most supported first'}</span></div>
    {!visible.length ? <Card className="text-center">No issues match your filters.</Card> : visible.map(issue => {
      const didUpvote = issue.upvotedBy?.includes(user.id);
      return <Card key={issue.id} className="issue-card">
        <Link to={`/issues/${issue.id}`} className="card-link"><div className="flex justify-between items-center gap-4"><h3 className="title-large">{issue.title}</h3><StatusBadge status={issue.status} /></div><p className="text-on-surface-variant"><Icon name="pin" size={14} />{issue.location} · {issue.category}</p><p className="mt-2">{issue.description}</p></Link>
        <div className="card-actions"><Button aria-label={didUpvote ? 'Remove upvote' : 'Upvote issue'} variant={didUpvote ? 'tonal' : 'outline'} onClick={() => upvote(issue)}><Icon name="up" size={16} />{issue.upvotes} upvotes</Button><Link to={`/issues/${issue.id}`} className="btn btn-text"><Icon name="chat" size={16} />Details & comments<Icon name="arrow" size={16} /></Link>{role === 'Admin' && <><Button variant="outline" onClick={() => setEditTarget(issue)}>Edit</Button><Button variant="outline" onClick={() => setDeleteTarget(issue)}>Delete</Button></>}</div>
      </Card>;
    })}
    {editTarget && <AdminEditModal title="Edit issue" values={{ title: editTarget.title, description: editTarget.description, location: editTarget.location, category: editTarget.category, severity: editTarget.severity, status: editTarget.status }} fields={[{ name: 'title', label: 'Title' }, { name: 'description', label: 'Description', type: 'textarea' }, { name: 'location', label: 'Location' }, { name: 'category', label: 'Category', type: 'select', options: issueCategories }, { name: 'severity', label: 'Priority', type: 'select', options: ['Low', 'Medium', 'High'] }, { name: 'status', label: 'Status', type: 'select', options: ['Reported', 'Under Review', 'In Progress', 'Resolved'] }]} onCancel={() => setEditTarget(null)} onSave={async values => { await updateIssue({ ...editTarget, ...values }); setEditTarget(null); toast('Issue updated'); }} />}
    {deleteTarget && <ConfirmModal title="Delete this issue?" message={deleteTarget.title} onCancel={() => setDeleteTarget(null)} onConfirm={async () => { await deleteIssue(deleteTarget.id); setDeleteTarget(null); toast('Issue deleted'); }} />}
  </>;
}
