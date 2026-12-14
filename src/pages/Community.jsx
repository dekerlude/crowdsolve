import { useEffect, useMemo, useRef, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import useDebounce from '../hooks/useDebounce';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Avatar from '../components/common/Avatar';
import CategoryBadge from '../components/common/CategoryBadge';
import ConfirmModal from '../components/common/ConfirmModal';
import AdminEditModal from '../components/common/AdminEditModal';
import CommentSection from '../components/common/CommentSection';
import PageHeader from '../components/common/PageHeader';
import Icon from '../components/common/Icon';

const categories = ['All', 'General', 'Help', 'Lost & Found', 'Recommendation', 'Buy/Sell', 'Other'];

export default function Community() {
  const posts = useAppStore(state => state.posts);
  const addPost = useAppStore(state => state.addPost);
  const updatePost = useAppStore(state => state.updatePost);
  const deletePost = useAppStore(state => state.deletePost);
  const { user, role } = useAuth();
  const toast = useToast();
  const [filter, setFilter] = useState('All');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [postError, setPostError] = useState('');
  const [category, setCategory] = useState('General');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [commentId, setCommentId] = useState(null);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const loadMoreRef = useRef(null);
  const query = useDebounce(search);

  const filtered = useMemo(() => posts.filter(post =>
    (filter === 'All' || post.category === filter)
    && `${post.content} ${post.authorName}`.toLowerCase().includes(query.toLowerCase())
  ), [posts, filter, query]);
  const shown = filtered.slice(0, page * 5);

  // Load another group when the bottom of the feed comes into view.
  useEffect(() => {
    if (shown.length >= filtered.length || !loadMoreRef.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) setPage(current => current + 1);
    });
    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [shown.length, filtered.length]);

  const like = async (post) => {
    const users = post.likedBy || (post.likedByMe ? [user.id] : []);
    const liked = users.includes(user.id);
    await updatePost({
      ...post,
      likedBy: liked ? users.filter(id => id !== user.id) : [...users, user.id],
      likes: Math.max(0, post.likes + (liked ? -1 : 1))
    });
    toast(liked ? 'Like removed' : 'Post liked');
  };

  const createPost = async (event) => {
    event.preventDefault();
    if (saving || content.trim().length < 5) return;
    setSaving(true);
    setPostError('');
    try {
    await addPost({ id: `post-${Date.now()}`, authorId: user.id, authorName: user.name, authorBlock: user.block, content: content.trim(), category, likes: 0, commentList: [], createdAt: new Date().toISOString() });
    setContent('');
    toast('Post published');
    } catch {
      setPostError('Could not save your post. Your draft is still here; check browser storage and try again.');
    } finally { setSaving(false); }
  };

  const addComment = async (post, text) => {
    await updatePost({ ...post, commentList: [...(post.commentList || []), { id: `comment-${Date.now()}`, authorName: user.name, content: text, createdAt: new Date().toISOString() }] });
    toast('Comment added');
  };

  const editComment = async (post, commentIdToEdit, nextText) => {
    await updatePost({ ...post, commentList: (post.commentList || []).map(comment => comment.id === commentIdToEdit ? { ...comment, content: nextText } : comment) });
    toast('Comment updated');
  };

  const deleteComment = async (post, commentIdToDelete) => {
    await updatePost({ ...post, commentList: (post.commentList || []).filter(comment => comment.id !== commentIdToDelete) });
    toast('Comment deleted');
  };

  return <>
    <PageHeader title="Good neighbors start here." description="A place for everyday conversations, helping hands, and shared ideas." eyebrow="THE COMMUNITY BOARD" />
    <Card className="compose-card">
      <div className="compose-heading"><Avatar name={user.name} size={42} /><div><strong>What’s on your mind, {user.name.split(' ')[0]}?</strong><p>Share something with your neighborhood.</p></div></div>
      <form onSubmit={createPost}>{postError && <p role="alert" className="field-error">{postError}</p>}<textarea disabled={saving} className="md3-input" rows="3" aria-label="Write a community post" placeholder="A recommendation, a question, or a little good news…" value={content} onChange={event => setContent(event.target.value)} /><div className="flex justify-between items-center mt-2"><select className="md3-input compact-select" aria-label="Post category" value={category} onChange={event => setCategory(event.target.value)}>{categories.filter(item => item !== 'All').map(item => <option key={item}>{item}</option>)}</select><Button type="submit" variant="primary" disabled={saving || content.trim().length < 5}>{saving ? 'Sharing…' : 'Share post'}<Icon name="arrow" size={16} /></Button></div></form>
    </Card>
    <input className="md3-input mb-4" aria-label="Search community" placeholder="Search posts" value={search} onChange={event => { setSearch(event.target.value); setPage(1); }} />
    <div className="filter-row mb-4">{categories.map(item => <Button key={item} variant={filter === item ? 'tonal' : 'outline'} onClick={() => { setFilter(item); setPage(1); }}>{item}</Button>)}</div>
    {!shown.length && <Card className="text-center">No posts match your search.</Card>}
    {shown.map(post => (
      <Card key={post.id}>
        <div className="flex justify-between items-center mb-4"><div className="flex items-center gap-4"><Avatar name={post.authorName} size={40} /><div><strong>{post.authorName}</strong><div className="label-medium text-on-surface-variant">Block {post.authorBlock}</div></div></div><small>{new Date(post.createdAt).toLocaleDateString()}</small></div>
        <p className="body-large mb-4">{post.content}</p>
        <div className="mb-4"><CategoryBadge category={post.category} /></div>
        <div className="flex gap-4">
          <Button variant={(post.likedBy || []).includes(user.id) ? 'tonal' : 'outline'} onClick={() => like(post)} aria-label="Like post"><Icon name="heart" size={16} />{post.likes}</Button>
          <Button variant="outline" onClick={() => setCommentId(commentId === post.id ? null : post.id)} aria-label="Show comments"><Icon name="chat" size={16} />{post.commentList?.length || 0}</Button>
          {role === 'Admin' && <Button variant="outline" onClick={() => setEditTarget(post)}>Edit</Button>}
          {(role === 'Admin' || post.authorId === user.id) && <Button variant="outline" onClick={() => setDeleteTarget(post)}>Delete</Button>}
        </div>
        {commentId === post.id && <CommentSection comments={post.commentList || []} onAdd={text => addComment(post, text)} canManage={role === 'Admin'} onEdit={(id, text) => editComment(post, id, text)} onDelete={id => deleteComment(post, id)} />}
      </Card>
    ))}
    {editTarget && <AdminEditModal title="Edit community post" values={{ content: editTarget.content, category: editTarget.category }} fields={[{ name: 'content', label: 'Post content', type: 'textarea' }, { name: 'category', label: 'Category', type: 'select', options: categories.filter(item => item !== 'All') }]} onCancel={() => setEditTarget(null)} onSave={async values => { await updatePost({ ...editTarget, ...values }); setEditTarget(null); toast('Post updated'); }} />}
    {deleteTarget && <ConfirmModal title="Delete this post?" message="This post and its comments will be removed." onCancel={() => setDeleteTarget(null)} onConfirm={async () => { await deletePost(deleteTarget.id); setDeleteTarget(null); toast('Post deleted'); }} />}
    {shown.length < filtered.length && <div ref={loadMoreRef} className="text-center mb-4"><Button variant="outline" onClick={() => setPage(current => current + 1)}>Load more posts</Button></div>}
  </>;
}
