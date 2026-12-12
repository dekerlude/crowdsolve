import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import AdminEditModal from '../components/common/AdminEditModal';
import ConfirmModal from '../components/common/ConfirmModal';
import PageHeader from '../components/common/PageHeader';

// Older demo records store one sample vote without a voter ID.
const votesBy = poll => poll.votesBy || (poll.hasVoted ? { 'user-001': poll.selectedOptionId } : {});

// Track each user's choice separately to prevent voting twice.
export default function Polls() {
  const polls = useAppStore(state => state.polls);
  const setPolls = useAppStore(state => state.setPolls);
  const updatePoll = useAppStore(state => state.updatePoll);
  const deletePoll = useAppStore(state => state.deletePoll);
  const { user, role } = useAuth();
  const toast = useToast();
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState('');
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const vote = (pollId, optionId) => {
    setPolls(polls.map(poll => {
      const selections = votesBy(poll);
      if (poll.id !== pollId || selections[user.id]) return poll;
      return { ...poll, options: poll.options.map(option => option.id === optionId ? { ...option, votes: option.votes + 1 } : option), totalVotes: poll.totalVotes + 1, votesBy: { ...selections, [user.id]: optionId } };
    }));
    toast('Your vote has been counted');
  };

  const createPoll = (event) => {
    event.preventDefault();
    const choices = options.split(',').map(item => item.trim()).filter(Boolean);
    if (!question.trim() || choices.length < 2 || new Set(choices.map(item => item.toLowerCase())).size !== choices.length) { toast('Add a question and at least two different choices.'); return; }
    setPolls([{ id: `poll-${Date.now()}`, question: question.trim(), options: choices.map((text, index) => ({ id: `option-${index}`, text, votes: 0 })), totalVotes: 0, voters: [] }, ...polls]);
    setQuestion('');
    setOptions('');
    toast('Poll created');
  };

  const savePoll = (values) => {
    const choices = values.options.split(',').map(item => item.trim()).filter(Boolean);
    if (choices.length < 2 || new Set(choices.map(item => item.toLowerCase())).size !== choices.length) { toast('Use at least two different choices.'); return; }
    if (editTarget.totalVotes > 0 && choices.join(',') !== editTarget.options.map(option => option.text).join(',')) { toast('Choices cannot change after voting starts. Create a new poll instead.'); return; }
    const updatedOptions = choices.map((text, index) => ({ id: editTarget.options[index]?.id || `option-${Date.now()}-${index}`, text, votes: editTarget.options[index]?.votes || 0 }));
    updatePoll({ ...editTarget, question: values.question.trim(), options: updatedOptions, totalVotes: updatedOptions.reduce((total, option) => total + option.votes, 0) });
    setEditTarget(null);
    toast('Poll updated');
  };

  return <>
    <PageHeader title="Your voice shapes this place." description="One community. Many perspectives. Have a say in what happens next." eyebrow="COMMUNITY POLLS" />
    {role === 'Admin' && <Card><h3 className="title-large mb-4">Create a poll</h3><form onSubmit={createPoll}><input className="md3-input mb-4" aria-label="Poll question" placeholder="Poll question" value={question} onChange={event => setQuestion(event.target.value)} required /><input className="md3-input mb-4" aria-label="Poll choices" placeholder="Options separated by commas" value={options} onChange={event => setOptions(event.target.value)} required /><Button type="submit" variant="primary">Publish Poll</Button></form></Card>}
    {!polls.length && <Card className="text-center">No active polls.</Card>}
    {polls.map(poll => {
      const selectedOption = votesBy(poll)[user.id];
      const hasVoted = Boolean(selectedOption);
      return <Card key={poll.id}>
        <div className="flex justify-between items-center mb-4"><h3 className="title-large">{poll.question}</h3>{role === 'Admin' && <div className="flex gap-2"><Button variant="outline" onClick={() => setEditTarget(poll)}>Edit</Button><Button variant="outline" onClick={() => setDeleteTarget(poll)}>Delete</Button></div>}</div>
        {poll.options.map(option => {
          const percentage = poll.totalVotes ? Math.round(option.votes * 100 / poll.totalVotes) : 0;
          return <div key={option.id} className="mb-4">{!hasVoted ? <Button variant="outline" style={{ width: '100%', justifyContent: 'flex-start' }} onClick={() => vote(poll.id, option.id)}>{option.text}</Button> : <><div className="flex justify-between"><span>{option.text} {selectedOption === option.id ? '(Your vote)' : ''}</span><span>{percentage}%</span></div><div className="poll-bar"><span style={{ width: `${percentage}%` }} /></div><small>{option.votes} votes</small></>}</div>;
        })}
        {hasVoted && <p>Total votes: {poll.totalVotes}</p>}
      </Card>;
    })}
    {editTarget && <AdminEditModal title="Edit poll" values={{ question: editTarget.question, options: editTarget.options.map(option => option.text).join(', ') }} fields={[{ name: 'question', label: 'Poll question' }, { name: 'options', label: 'Options separated by commas', type: 'textarea' }]} onCancel={() => setEditTarget(null)} onSave={savePoll} />}
    {deleteTarget && <ConfirmModal title="Delete this poll?" message={deleteTarget.question} onCancel={() => setDeleteTarget(null)} onConfirm={() => { deletePoll(deleteTarget.id); setDeleteTarget(null); toast('Poll deleted'); }} />}
  </>;
}
