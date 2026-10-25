import { useState } from 'react';
import Button from './Button';

export default function AdminEditModal({ title, fields, values, onCancel, onSave }) {
  const [form, setForm] = useState(values);

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submit = (event) => {
    event.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal-card admin-edit-modal" role="dialog" aria-modal="true" aria-labelledby="admin-edit-title">
        <div className="admin-modal-heading">
          <div><span>ADMIN CONTROL</span><h2 id="admin-edit-title">{title}</h2></div>
          <button type="button" onClick={onCancel} aria-label="Close edit dialog">×</button>
        </div>
        <form onSubmit={submit}>
          {fields.map(field => (
            <div className="md3-input-group" key={field.name}>
              <label className="md3-input-label" htmlFor={`admin-${field.name}`}>{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea id={`admin-${field.name}`} className="md3-input" name={field.name} rows="4" value={form[field.name] || ''} onChange={change} required />
              ) : field.type === 'select' ? (
                <select id={`admin-${field.name}`} className="md3-input" name={field.name} value={form[field.name] || ''} onChange={change} required>
                  {field.options.map(option => <option key={option}>{option}</option>)}
                </select>
              ) : (
                <input id={`admin-${field.name}`} className="md3-input" name={field.name} type={field.type || 'text'} value={form[field.name] || ''} onChange={change} required />
              )}
            </div>
          ))}
          <div className="flex gap-4 justify-end">
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            <Button type="submit" variant="primary">Save changes</Button>
          </div>
        </form>
      </section>
    </div>
  );
}
