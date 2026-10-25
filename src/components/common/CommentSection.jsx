import { useState } from 'react';
import Input from './Input';
import Button from './Button';

export default function CommentSection({ comments = [], onAdd, canManage = false, onEdit, onDelete }) {
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim());
    setText('');
  };

  const startEdit = (comment) => {
    setEditingId(comment.id);
    setEditText(comment.content);
  };

  const saveEdit = (commentId) => {
    if (!editText.trim()) return;
    onEdit(commentId, editText.trim());
    setEditingId(null);
    setEditText('');
  };

  return (
    <div className="comment-section">
      {comments.map(comment => (
        <div key={comment.id} className="comment-row">
          {editingId === comment.id ? (
            <div className="comment-edit-row">
              <Input aria-label="Edit comment" value={editText} onChange={event => setEditText(event.target.value)} />
              <Button type="button" variant="tonal" onClick={() => saveEdit(comment.id)}>Save</Button>
              <Button type="button" variant="text" onClick={() => setEditingId(null)}>Cancel</Button>
            </div>
          ) : (
            <>
              <p><strong>{comment.authorName}:</strong> {comment.content}</p>
              {canManage && <div className="comment-admin-actions"><button type="button" onClick={() => startEdit(comment)}>Edit</button><button type="button" onClick={() => onDelete(comment.id)}>Delete</button></div>}
            </>
          )}
        </div>
      ))}
      <form className="flex gap-2 items-center mt-4" onSubmit={submit}>
        <Input aria-label="Write a comment" placeholder="Write a comment..." value={text} onChange={event => setText(event.target.value)} style={{ marginBottom: 0, height: 40 }} />
        <Button type="submit" variant="tonal">Send</Button>
      </form>
    </div>
  );
}
