import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import TextArea from '../components/common/TextArea';
import Select from '../components/common/Select';
import PageHeader from '../components/common/PageHeader';
import Icon from '../components/common/Icon';

export default function ReportIssue() {
  const addIssue = useAppStore(state => state.addIssue); const issues = useAppStore(state => state.issues);
  const { user } = useAuth(); const toast = useToast(); const navigate = useNavigate();
  const [values, setValues] = useState({ title: '', category: 'Water', location: '', description: '', severity: 'Medium' });
  const [errors, setErrors] = useState({}); const [image, setImage] = useState('');
  const [imageError, setImageError] = useState('');
  const [saving, setSaving] = useState(false);
  const [readingImage, setReadingImage] = useState(false);
  const titleRef = useRef(null);
  const imageReader = useRef(null);
  useEffect(() => () => imageReader.current?.abort(), []);
  const similar = useMemo(() => values.title.length > 2 ? issues.filter(item => item.title.toLowerCase().includes(values.title.toLowerCase().slice(0, 4))).slice(0, 3) : [], [values.title, issues]);
  const change = event => setValues({ ...values, [event.target.name]: event.target.value });
  // Cancel the previous read if another photo is selected quickly.
  const chooseImage = event => {
    if (imageReader.current?.readyState === FileReader.LOADING) imageReader.current.abort();
    const file = event.target.files?.[0];
    setImage('');
    setReadingImage(false);
    if (!file) { setImageError(''); return; }
    if (!file.type.startsWith('image/') || file.size > 500_000) {
      setImageError('Choose an image smaller than 500 KB.');
      setImage('');
      return;
    }
    const reader = new FileReader();
    imageReader.current = reader;
    setReadingImage(true);
    reader.onload = () => { if (imageReader.current !== reader) return; setImage(String(reader.result)); setImageError(''); setReadingImage(false); };
    reader.onerror = () => { if (imageReader.current !== reader) return; setImageError('Could not read this image. Try another one.'); setReadingImage(false); };
    reader.readAsDataURL(file);
  };
  const submit = async event => {
    event.preventDefault();
    if (saving || readingImage) return;
    const nextErrors = {};
    if (values.title.trim().length < 5) nextErrors.title = 'Use at least 5 characters.';
    if (values.location.trim().length < 2) nextErrors.location = 'Enter where the issue is.';
    if (values.description.trim().length < 10) nextErrors.description = 'Please add at least 10 characters of detail.';
    setErrors(nextErrors); if (Object.keys(nextErrors).length) { titleRef.current?.focus(); return; }
    setSaving(true);
    try {
    await addIssue({ id: `issue-${Date.now()}`, ...values, title: values.title.trim(), description: values.description.trim(), location: values.location.trim(), image, status: 'Reported', upvotes: 0, upvotedBy: [], commentList: [], timeline: [{ status: 'Reported', changedAt: new Date().toISOString(), changedBy: user.name }], reportedBy: user.id, createdAt: new Date().toISOString() });
    toast('Issue reported'); navigate('/issues');
    } catch {
      setErrors({ form: 'Could not save the report. Your browser storage may be full; try a smaller photo.' });
    } finally { setSaving(false); }
  };
  return <><PageHeader title="Let’s make it better." description="Tell us what needs attention. Your report is the first step toward a solution." eyebrow="REPORT AN ISSUE" /><div className="form-layout"><Card><h2 className="form-section-title">The details that make a difference</h2><form onSubmit={submit} noValidate>
    <Input label="Issue title" name="title" ref={titleRef} value={values.title} onChange={change} required placeholder="E.g. Water leaking in basement" />{errors.title && <p className="field-error">{errors.title}</p>}
    {similar.length > 0 && <div className="similar-box"><strong>Similar issues</strong>{similar.map(item => <div key={item.id}><a href={`/issues/${item.id}`}>{item.title}</a> · {item.status}</div>)}</div>}
    <Select label="Category" name="category" value={values.category} onChange={change}>{['Water', 'Electricity', 'Maintenance', 'Cleanliness', 'Parking', 'Security', 'Other'].map(value => <option key={value}>{value}</option>)}</Select>
    <Input label="Location" name="location" value={values.location} onChange={change} required placeholder="E.g. Block B parking" />{errors.location && <p className="field-error">{errors.location}</p>}
    <TextArea label="Description" name="description" value={values.description} onChange={change} required placeholder="Describe the problem in detail..." />{errors.description && <p className="field-error">{errors.description}</p>}
    <Select label="Severity" name="severity" value={values.severity} onChange={change}>{['Low', 'Medium', 'High'].map(value => <option key={value}>{value}</option>)}</Select>
    <div className="md3-input-group"><label className="md3-input-label" htmlFor="issue-image">Add a photo (optional, under 500 KB)</label><input id="issue-image" type="file" accept="image/*" onChange={chooseImage} />{imageError && <p className="field-error" role="alert">{imageError}</p>}{image && <img className="image-preview" src={image} alt="Issue preview" />}</div>
    <p className="field-error" role="alert">{errors.form}</p><div className="flex gap-4"><Button type="submit" variant="primary" disabled={saving || readingImage}>{saving ? "Saving…" : "Submit Issue"}</Button><Button type="button" variant="outline" onClick={() => navigate('/issues')}>Cancel</Button></div>
  </form></Card><aside className="form-guide"><Icon name="leaf" size={28} /><h3>A good report goes a long way.</h3><p>Help your community understand the problem and find a solution faster.</p><ul><li>Give your issue a clear, specific title.</li><li>Include the block, floor, or nearby landmark.</li><li>Add a photo if it helps explain the problem.</li><li>Check similar issues before creating a new one.</li></ul><p>You can follow status updates from the issue details page.</p></aside></div></>;
}
