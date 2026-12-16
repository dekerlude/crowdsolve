import axios from 'axios';
import seed from '../../db.json';

// A static Vercel deployment cannot run the local JSON Server process.
// Keep the same asynchronous API for the demo, backed by browser storage.
const configuredUrl = import.meta.env.VITE_API_URL;
const localDemo = import.meta.env.PROD && (!configuredUrl || /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(configuredUrl));
const api = axios.create({ baseURL: configuredUrl || 'http://localhost:3001', timeout: 8000 });
const demoKey = collection => `crowdsolve_${collection}`;
const demoRead = collection => {
  try {
    const saved = JSON.parse(localStorage.getItem(demoKey(collection)));
    return Array.isArray(saved) ? saved : seed[collection];
  } catch { return seed[collection]; }
};
const demoWrite = (collection, records) => localStorage.setItem(demoKey(collection), JSON.stringify(records));

// Retrying a create after a lost response must not create a second record.
const save = async (collection, record) => {
  if (localDemo) {
    const records = demoRead(collection);
    demoWrite(collection, [...records.filter(item => String(item.id) !== String(record.id)), record]);
    return record;
  }
  try { return (await api.put(`/${collection}/${record.id}`, record)).data; }
  catch (error) {
    if (error.response?.status !== 404) throw error;
    return (await api.post(`/${collection}`, record)).data;
  }
};
const remove = async (collection, id) => {
  if (localDemo) {
    demoWrite(collection, demoRead(collection).filter(item => String(item.id) !== String(id)));
    return;
  }
  try { await api.delete(`/${collection}/${id}`); }
  catch (error) { if (error.response?.status !== 404) throw error; }
};

export const getIssues = () => localDemo ? Promise.resolve(demoRead('issues')) : api.get('/issues').then(response => response.data);
export const saveIssue = (issue) => save('issues', issue);
export const updateIssue = (issue) => localDemo ? save('issues', issue) : api.put(`/issues/${issue.id}`, issue).then(response => response.data);
export const removeIssue = (id) => remove('issues', id);
export const getPosts = () => localDemo ? Promise.resolve(demoRead('posts')) : api.get('/posts').then(response => response.data);
export const savePost = (post) => save('posts', post);
export const updatePost = (post) => localDemo ? save('posts', post) : api.put(`/posts/${post.id}`, post).then(response => response.data);
export const removePost = (id) => remove('posts', id);
