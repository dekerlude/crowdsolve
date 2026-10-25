import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001' });

export const getIssues = () => api.get('/issues').then(response => response.data);
export const saveIssue = (issue) => api.post('/issues', issue).then(response => response.data);
export const updateIssue = (issue) => api.put(`/issues/${issue.id}`, issue).then(response => response.data);
export const removeIssue = (id) => api.delete(`/issues/${id}`);
export const getPosts = () => api.get('/posts').then(response => response.data);
export const savePost = (post) => api.post('/posts', post).then(response => response.data);
export const updatePost = (post) => api.put(`/posts/${post.id}`, post).then(response => response.data);
export const removePost = (id) => api.delete(`/posts/${id}`);
