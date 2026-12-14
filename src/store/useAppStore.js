import { create } from 'zustand';
import { initialIssues } from '../data/issues';
import { initialPosts } from '../data/posts';
import { initialPolls } from '../data/polls';
import { initialNotifications } from '../data/notifications';
import { events as initialEvents } from '../data/events';
import { announcements as initialAnnouncements } from '../data/announcements';
import * as api from '../api/crowdsolveApi';

const read = (key, fallback) => {
  try { const saved = JSON.parse(localStorage.getItem(key)); return Array.isArray(saved) ? saved : fallback; }
  catch { return fallback; }
};
const persist = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const requests = {
  issue: { add: api.saveIssue, update: api.updateIssue, delete: api.removeIssue },
  post: { add: api.savePost, update: api.updatePost, delete: api.removePost }
};
let loadPromise = null;

export const useAppStore = create((set, get) => ({
  issues: read('crowdsolve_issues', initialIssues),
  posts: read('crowdsolve_posts', initialPosts),
  polls: read('crowdsolve_polls', initialPolls),
  events: read('crowdsolve_events', initialEvents),
  announcements: read('crowdsolve_announcements', initialAnnouncements),
  notifications: read('crowdsolve_notifications', initialNotifications),
  pending: read('crowdsolve_pending', []),
  loading: false,
  error: '',
  loadApp: async () => {
    if (loadPromise) return loadPromise;
    loadPromise = (async () => {
      set({ loading: true, error: '' });
      try {
        // Replay offline changes before accepting a fresh copy from the API.
        while (get().pending.length) {
          const change = get().pending[0];
          await requests[change.collection][change.action](change.value);
          const remaining = get().pending.slice(1);
          persist('crowdsolve_pending', remaining);
          set({ pending: remaining });
        }
        const [issues, posts] = await Promise.all([api.getIssues(), api.getPosts()]);
        if (get().pending.length) {
          set({ loading: false, error: 'New changes are saved locally. Retry to sync them.' });
          return;
        }
        persist('crowdsolve_issues', issues); persist('crowdsolve_posts', posts);
        set({ issues, posts, loading: false });
      } catch {
        set({ loading: false, error: 'The local API is unavailable. Showing saved demo data; pending changes will sync on retry.' });
      }
    })();
    try { await loadPromise; } finally { loadPromise = null; }
  },
  syncChange: async (collection, action, value) => {
    // Persist every write first, then send writes in their original order.
    const pending = [...get().pending, { collection, action, value }];
    persist('crowdsolve_pending', pending);
    set({ pending });
    await get().loadApp();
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
    await get().syncChange('issue', 'add', issue);
  },
  addPost: async (post) => {
    get().setPosts([post, ...get().posts]);
    await get().syncChange('post', 'add', post);
  },
  deleteIssue: async (id) => {
    get().setIssues(get().issues.filter(issue => issue.id !== id));
    await get().syncChange('issue', 'delete', id);
  },
  deletePost: async (id) => {
    get().setPosts(get().posts.filter(post => post.id !== id));
    await get().syncChange('post', 'delete', id);
  },
  updateIssue: async (updatedIssue, actorName = 'Admin') => {
    const previous = get().issues.find(issue => issue.id === updatedIssue.id);
    if (previous && previous.status !== updatedIssue.status) {
      const changedAt = new Date().toISOString();
      updatedIssue = { ...updatedIssue, timeline: [...(previous.timeline || []), { status: updatedIssue.status, changedAt, changedBy: actorName }] };
      get().addNotification({ id: `notification-${Date.now()}`, title: 'Issue status updated', message: `${updatedIssue.title} is now ${updatedIssue.status}.`, type: 'Issue', createdAt: changedAt, read: false });
    }
    get().setIssues(get().issues.map(issue => issue.id === updatedIssue.id ? updatedIssue : issue));
    await get().syncChange('issue', 'update', updatedIssue);
  },
  updatePost: async (updatedPost) => {
    get().setPosts(get().posts.map(post => post.id === updatedPost.id ? updatedPost : post));
    await get().syncChange('post', 'update', updatedPost);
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
    await get().updateIssue({ ...issue, status }, actorName);
  }
}));
