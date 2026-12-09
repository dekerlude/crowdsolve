import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001', timeout: 8000 });

// Retrying a create after a lost response must not create a second record.
const save = async (collection, record) => {
  try { return (await api.put(`/${collection}/${record.id}`, record)).data; }
  catch (error) {
    if (error.response?.status !== 404) throw error;
    return (await api.post(`/${collection}`, record)).data;
  }
};
const remove = async (collection, id) => {
  try { await api.delete(`/${collection}/${id}`); }
  catch (error) { if (error.response?.status !== 404) throw error; }
};

export const getIssues = () => api.get('/issues').then(response => response.data);
export const saveIssue = (issue) => save('issues', issue);
export const updateIssue = (issue) => api.put(`/issues/${issue.id}`, issue).then(response => response.data);
export const removeIssue = (id) => remove('issues', id);
export const getPosts = () => api.get('/posts').then(response => response.data);
export const savePost = (post) => save('posts', post);
export const updatePost = (post) => api.put(`/posts/${post.id}`, post).then(response => response.data);
export const removePost = (id) => remove('posts', id);
