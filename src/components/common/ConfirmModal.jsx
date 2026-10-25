import Button from './Button';
export default function ConfirmModal({ title, message, onCancel, onConfirm }) {
  return <div className="modal-backdrop" role="presentation"><section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title"><h2 id="modal-title" className="title-large mb-4">{title}</h2><p className="mb-4">{message}</p><div className="flex gap-4 justify-end"><Button variant="outline" onClick={onCancel}>Cancel</Button><Button variant="primary" onClick={onConfirm}>Delete</Button></div></section></div>;
}
