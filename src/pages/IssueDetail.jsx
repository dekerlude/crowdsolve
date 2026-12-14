import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import StatusBadge from '../components/common/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Icon from '../components/common/Icon';
import PageHeader from '../components/common/PageHeader';
import CommentSection from '../components/common/CommentSection';
import AdminEditModal from '../components/common/AdminEditModal';
import ConfirmModal from '../components/common/ConfirmModal';

const issueCategories = ['Water', 'Electricity', 'Maintenance', 'Cleanliness', 'Security', 'Parking', 'Other'];

export default function IssueDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const issue = useAppStore(state => state.issues.find(item => String(item.id) === id));
  const updateStatus = useAppStore(state => state.updateIssueStatus);
  const updateIssue = useAppStore(state => state.updateIssue);
  const deleteIssue = useAppStore(state => state.deleteIssue);
  const { role, user } = useAuth();
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!issue) return <Card>Issue not found. <Link to="/issues">Browse issues</Link></Card>;

  const statusChange = async (event) => {
    await updateStatus(issue.id, event.target.value, user.name);
    toast('Issue status updated and notification sent');
  };

  // Replace the issue through the store so comments also enter the API queue.
  const addComment = async (text) => {
    await updateIssue({ ...issue, commentList: [...(issue.commentList || []), { id: `comment-${Date.now()}`, authorName: user.name, content: text, createdAt: new Date().toISOString() }] });
    toast('Comment added');
  };

  const editComment = async (commentId, text) => {
    await updateIssue({ ...issue, commentList: (issue.commentList || []).map(comment => comment.id === commentId ? { ...comment, content: text } : comment) });
    toast('Comment updated');
  };

  const deleteComment = async (commentId) => {
    await updateIssue({ ...issue, commentList: (issue.commentList || []).filter(comment => comment.id !== commentId) });
    toast('Comment deleted');
  };

  return <>
    <Link to="/issues" className="back-link">← All issues</Link>
    <PageHeader title={issue.title} eyebrow="ISSUE DETAILS">
      <div className="flex gap-2 items-center">
        <StatusBadge status={issue.status} />
        {role === 'Admin' && <><Button variant="outline" onClick={() => setEditing(true)}>Edit</Button><Button variant="outline" onClick={() => setConfirmDelete(true)}>Delete</Button></>}
      </div>
    </PageHeader>
    <Card>
      <p className="body-large">{issue.description}</p>
      <p className="event-meta mt-4"><Icon name="pin" size={16} />{issue.location} · {issue.category} · {issue.severity} priority</p>
      {issue.image && <img className="image-preview" src={issue.image} alt="Reported issue" />}
      {role === 'Admin' && <label className="md3-input-label mt-4">Update status <select className="md3-input" value={issue.status} onChange={statusChange}><option>Reported</option><option>Under Review</option><option>In Progress</option><option>Resolved</option></select></label>}
    </Card>
    <Card><h3 className="title-large mb-4">Every step toward a solution</h3><div className="status-timeline">{(issue.timeline || [{ status: issue.status, changedAt: issue.createdAt, changedBy: 'CrowdSolve' }]).map((step, index) => <div className="timeline-step" key={`${index}-${step.status}`}><span className="timeline-dot"><Icon name="check" size={14} /></span><strong>{step.status}</strong><p className="text-on-surface-variant">{new Date(step.changedAt).toLocaleString()} · {step.changedBy}</p></div>)}</div></Card>
    <Card><h3 className="title-large mb-4">The conversation</h3><CommentSection comments={issue.commentList || []} onAdd={addComment} canManage={role === 'Admin'} onEdit={editComment} onDelete={deleteComment} /></Card>
    {editing && <AdminEditModal title="Edit issue" values={{ title: issue.title, description: issue.description, location: issue.location, category: issue.category, severity: issue.severity, status: issue.status }} fields={[{ name: 'title', label: 'Title' }, { name: 'description', label: 'Description', type: 'textarea' }, { name: 'location', label: 'Location' }, { name: 'category', label: 'Category', type: 'select', options: issueCategories }, { name: 'severity', label: 'Priority', type: 'select', options: ['Low', 'Medium', 'High'] }, { name: 'status', label: 'Status', type: 'select', options: ['Reported', 'Under Review', 'In Progress', 'Resolved'] }]} onCancel={() => setEditing(false)} onSave={async values => { await updateIssue({ ...issue, ...values }); setEditing(false); toast('Issue updated'); }} />}
    {confirmDelete && <ConfirmModal title="Delete this issue?" message={issue.title} onCancel={() => setConfirmDelete(false)} onConfirm={async () => { await deleteIssue(issue.id); toast('Issue deleted'); navigate('/issues'); }} />}
  </>;
}
