import { create } from 'zustand';
import { initialIssues } from '../data/issues';
import { initialPosts } from '../data/posts';
import { initialPolls } from '../data/polls';
import { initialNotifications } from '../data/notifications';
import { events as initialEvents } from '../data/events';
import { announcements as initialAnnouncements } from '../data/announcements';
import * as api from '../api/crowdsolveApi';

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};
const persist = (key, value) => localStorage.setItem(key, JSON.stringify(value));

export const useAppStore = create((set, get) => ({
  issues: read('crowdsolve_issues', initialIssues),
  posts: read('crowdsolve_posts', initialPosts),
  polls: read('crowdsolve_polls', initialPolls),
  events: read('crowdsolve_events', initialEvents),
  announcements: read('crowdsolve_announcements', initialAnnouncements),
  notifications: read('crowdsolve_notifications', initialNotifications),
  loading: false,
  error: '',
  loadApp: async () => {
    set({ loading: true, error: '' });
    try {
      const [issues, posts] = await Promise.all([api.getIssues(), api.getPosts()]);
      persist('crowdsolve_issues', issues); persist('crowdsolve_posts', posts);
      set({ issues, posts, loading: false });
    } catch {
      set({ loading: false, error: 'The local API is unavailable. Showing saved demo data.' });
    }
  },
  setIssues: (issues) => { persist('crowdsolve_issues', issues); set({ issues }); },
  setPosts: (posts) => { persist('crowdsolve_posts', posts); set({ posts }); },
  setPolls: (polls) => { persist('crowdsolve_polls', polls); set({ polls }); },
  setEvents: (events) => { persist('crowdsolve_events', events); set({ events }); },
  setAnnouncements: (announcements) => { persist('crowdsolve_announcements', announcements); set({ announcements }); },
  setNotifications: (notifications) => { persist('crowdsolve_notifications', notifications); set({ notifications }); },
  addNotification: (notification) => get().setNotifications([notification, ...get().notifications]),
  addIssue: async (issue) => {
    get().setIssues([issue, ...get().issues]);
    try { await api.saveIssue(issue); } catch { /* local state remains available */ }
  },
  addPost: async (post) => {
    get().setPosts([post, ...get().posts]);
    try { await api.savePost(post); } catch { /* local state remains available */ }
  },
  deleteIssue: async (id) => {
    get().setIssues(get().issues.filter(issue => issue.id !== id));
    try { await api.removeIssue(id); } catch { /* local state remains available */ }
  },
  deletePost: async (id) => {
    get().setPosts(get().posts.filter(post => post.id !== id));
    try { await api.removePost(id); } catch { /* local state remains available */ }
  },
  updateIssue: async (updatedIssue) => {
    get().setIssues(get().issues.map(issue => issue.id === updatedIssue.id ? updatedIssue : issue));
    try { await api.updateIssue(updatedIssue); } catch { /* local state remains available */ }
  },
  updatePost: async (updatedPost) => {
    get().setPosts(get().posts.map(post => post.id === updatedPost.id ? updatedPost : post));
    try { await api.updatePost(updatedPost); } catch { /* local state remains available */ }
  },
  updateEvent: (updatedEvent) => get().setEvents(get().events.map(event => event.id === updatedEvent.id ? updatedEvent : event)),
  deleteEvent: (id) => get().setEvents(get().events.filter(event => event.id !== id)),
  updatePoll: (updatedPoll) => get().setPolls(get().polls.map(poll => poll.id === updatedPoll.id ? updatedPoll : poll)),
  deletePoll: (id) => get().setPolls(get().polls.filter(poll => poll.id !== id)),
  updateAnnouncement: (updatedAnnouncement) => get().setAnnouncements(get().announcements.map(item => item.id === updatedAnnouncement.id ? updatedAnnouncement : item)),
  deleteAnnouncement: (id) => get().setAnnouncements(get().announcements.filter(item => item.id !== id)),
  updateIssueStatus: async (issueId, status, actorName) => {
    const issue = get().issues.find(item => String(item.id) === String(issueId));
    if (!issue) return;
    const entry = { status, changedAt: new Date().toISOString(), changedBy: actorName };
    const updated = { ...issue, status, timeline: [...(issue.timeline || []), entry] };
    get().setIssues(get().issues.map(item => item.id === issue.id ? updated : item));
    try { await api.updateIssue(updated); } catch { /* local state remains available */ }
    get().addNotification({ id: `notification-${Date.now()}`, title: 'Issue status updated', message: `${issue.title} is now ${status}.`, type: 'Issue', createdAt: entry.changedAt, read: false });
  }
}));
