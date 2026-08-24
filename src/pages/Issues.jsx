import { useState } from 'react';
import { Link } from 'react-router-dom';
import { currentUser } from '../data/residents';
import StatusBadge from '../components/common/StatusBadge';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import CategoryBadge from '../components/common/CategoryBadge';
import Input from '../components/common/Input';

export default function Issues({ issues, setIssues }) {
  const [filter, setFilter] = useState('All');
  
  // Local state for comments
  const [expandedComments, setExpandedComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});

  const handleUpvote = (issueId) => {
    setIssues(issues.map(issue => {
      if (issue.id === issueId) {
        return { ...issue, upvotes: issue.upvotes + 1 };
      }
      return issue;
    }));
  };
  
  const toggleComments = (issueId) => {
    setExpandedComments(prev => ({
      ...prev,
      [issueId]: !prev[issueId]
    }));
  };

  const handleCommentChange = (issueId, text) => {
    setCommentInputs(prev => ({
      ...prev,
      [issueId]: text
    }));
  };

  const handleCommentSubmit = (issueId, e) => {
    e.preventDefault();
    const text = commentInputs[issueId];
    if (!text || !text.trim()) return;

    setIssues(issues.map(issue => {
      if (issue.id === issueId) {
        const newComment = {
          id: `comment-${Date.now()}`,
          authorName: currentUser.name,
          content: text.trim(),
          createdAt: new Date().toISOString()
        };
        const currentCommentsList = issue.commentList || [];
        return {
          ...issue,
          commentList: [...currentCommentsList, newComment]
        };
      }
      return issue;
    }));
    
    // Clear input
    setCommentInputs(prev => ({
      ...prev,
      [issueId]: ''
    }));
  };

  const filteredIssues = filter === 'All' 
    ? issues 
    : issues.filter(issue => issue.category === filter);

  return (
    <div style={{ position: 'relative' }}>
      <div className="flex justify-between items-center mb-4" style={{ paddingTop: '16px' }}>
        <h2 className="display-large" style={{ fontSize: '2.5rem' }}>Society Issues</h2>
        <Link to="/report-issue"><Button variant="primary">Report Issue</Button></Link>
      </div>

      <div className="mb-4 flex gap-2" style={{ overflowX: 'auto', paddingBottom: '16px' }}>
        {['All', 'Water', 'Electricity', 'Maintenance', 'Cleanliness', 'Security'].map(cat => (
          <Button 
            key={cat}
            variant={filter === cat ? 'tonal' : 'outline'}
            onClick={() => setFilter(cat)}
            style={{ whiteSpace: 'nowrap' }}
          >
            {cat}
          </Button>
        ))}
      </div>

      <div>
        {filteredIssues.length === 0 ? (
          <Card className="text-center">
            <p className="body-large text-on-surface-variant" style={{ padding: '24px 0' }}>No issues found in this category.</p>
          </Card>
        ) : (
          filteredIssues.map(issue => (
            <Card key={issue.id} interactive={true}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="title-large" style={{ marginBottom: '4px' }}>{issue.title}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <StatusBadge status={issue.status} />
                    <CategoryBadge category={issue.category} />
                  </div>
                </div>
              </div>
              <p className="label-medium text-on-surface-variant mb-2">📍 {issue.location}</p>
              <p className="body-medium mb-4">{issue.description}</p>
              
              <div className="flex items-center gap-4">
                <Button 
                  variant="outline"
                  onClick={() => handleUpvote(issue.id)}
                >
                  👍 {issue.upvotes}
                </Button>
                <Button variant="outline" onClick={() => toggleComments(issue.id)}>
                  💬 {issue.commentList?.length || 0}
                </Button>
              </div>
              
              {expandedComments[issue.id] && (
                <div className="mt-4" style={{ borderTop: '1px solid var(--md-outline)', paddingTop: '16px' }}>
                  {(issue.commentList || []).map(comment => (
                    <div key={comment.id} className="mb-2">
                      <strong>{comment.authorName}</strong>: {comment.content}
                    </div>
                  ))}
                  
                  <form onSubmit={(e) => handleCommentSubmit(issue.id, e)} className="flex gap-2 mt-4 items-center">
                    <Input 
                      placeholder="Write a comment..." 
                      value={commentInputs[issue.id] || ''} 
                      onChange={(e) => handleCommentChange(issue.id, e.target.value)}
                      style={{ marginBottom: 0, height: '40px' }}
                    />
                    <Button type="submit" variant="tonal">Send</Button>
                  </form>
                </div>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
