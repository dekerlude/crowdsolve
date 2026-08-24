import { useState } from 'react';
import { currentUser } from '../data/residents';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Avatar from '../components/common/Avatar';
import CategoryBadge from '../components/common/CategoryBadge';
import Input from '../components/common/Input';

export default function Community({ posts, setPosts }) {
  const [filter, setFilter] = useState('All');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('General');
  
  // Local state for comments
  const [expandedComments, setExpandedComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});

  const handleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const isLiked = post.likedByMe;
        return { 
          ...post, 
          likes: isLiked ? post.likes - 1 : post.likes + 1,
          likedByMe: !isLiked
        };
      }
      return post;
    }));
  };
  
  const toggleComments = (postId) => {
    setExpandedComments(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const handleCommentChange = (postId, text) => {
    setCommentInputs(prev => ({
      ...prev,
      [postId]: text
    }));
  };

  const handleCommentSubmit = (postId, e) => {
    e.preventDefault();
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newComment = {
          id: `comment-${Date.now()}`,
          authorName: currentUser.name,
          content: text.trim(),
          createdAt: new Date().toISOString()
        };
        const currentCommentsList = post.commentList || [];
        return {
          ...post,
          commentList: [...currentCommentsList, newComment]
        };
      }
      return post;
    }));
    
    // Clear input
    setCommentInputs(prev => ({
      ...prev,
      [postId]: ''
    }));
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost = {
      id: `post-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorBlock: currentUser.block,
      content: newPostContent,
      category: newPostCategory,
      likes: 0,
      comments: 0,
      commentList: [],
      createdAt: new Date().toISOString()
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  const filteredPosts = filter === 'All' 
    ? posts 
    : posts.filter(post => post.category === filter);

  const categories = ['All', 'General', 'Help', 'Lost & Found', 'Recommendation', 'Buy/Sell', 'Other'];

  return (
    <div style={{ position: 'relative' }}>
      <div className="mb-4" style={{ paddingTop: '16px' }}>
        <h2 className="display-large" style={{ fontSize: '2.5rem' }}>Community</h2>
      </div>

      <Card>
        <form onSubmit={handlePostSubmit}>
          <div className="md3-input-group">
            <textarea 
              className="md3-input" 
              rows="3" 
              style={{ height: 'auto', paddingTop: '16px', paddingBottom: '16px' }}
              placeholder="What is happening in the community?"
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
            ></textarea>
          </div>
          
          <div className="flex justify-between items-center mt-2">
            <select 
              className="md3-input" 
              style={{ width: 'auto', height: '40px', padding: '0 16px', marginTop: 0 }}
              value={newPostCategory}
              onChange={(e) => setNewPostCategory(e.target.value)}
            >
              {categories.filter(c => c !== 'All').map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <Button type="submit" variant="primary" disabled={!newPostContent.trim()}>
              Post
            </Button>
          </div>
        </form>
      </Card>

      <div className="mb-4 flex gap-2" style={{ overflowX: 'auto', paddingBottom: '16px' }}>
        {categories.map(cat => (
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
        {filteredPosts.length === 0 ? (
          <Card className="text-center">
            <p className="body-large text-on-surface-variant" style={{ padding: '24px 0' }}>No posts found in this category.</p>
          </Card>
        ) : (
          filteredPosts.map(post => (
            <Card key={post.id} interactive={true}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <Avatar name={post.authorName} size={40} />
                  <div>
                    <h4 className="title-large" style={{ fontSize: '1rem', margin: 0 }}>{post.authorName}</h4>
                    <span className="label-medium text-on-surface-variant">Block {post.authorBlock}</span>
                  </div>
                </div>
                <small className="label-medium text-on-surface-variant">{new Date(post.createdAt).toLocaleDateString()}</small>
              </div>
              <p className="body-large mb-4">{post.content}</p>
              <div className="mb-4">
                <CategoryBadge category={post.category} />
              </div>
              <div className="flex items-center gap-4">
                <Button 
                  variant={post.likedByMe ? 'primary' : 'outline'}
                  onClick={() => handleLike(post.id)}
                >
                  {post.likedByMe ? '❤️' : '🤍'} {post.likes}
                </Button>
                <Button variant="outline" onClick={() => toggleComments(post.id)}>
                  💬 {post.commentList?.length || 0}
                </Button>
              </div>
              
              {expandedComments[post.id] && (
                <div className="mt-4" style={{ borderTop: '1px solid var(--md-outline)', paddingTop: '16px' }}>
                  {(post.commentList || []).map(comment => (
                    <div key={comment.id} className="mb-2">
                      <strong>{comment.authorName}</strong>: {comment.content}
                    </div>
                  ))}
                  
                  <form onSubmit={(e) => handleCommentSubmit(post.id, e)} className="flex gap-2 mt-4 items-center">
                    <Input 
                      placeholder="Write a comment..." 
                      value={commentInputs[post.id] || ''} 
                      onChange={(e) => handleCommentChange(post.id, e.target.value)}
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
