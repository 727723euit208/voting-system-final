import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const pollAPI = {
  getPublicPolls: () => api.get('/polls/public'),
  createPoll: (pollData) => api.post('/polls', pollData),
  getPoll: (id) => api.get(`/polls/${id}`),
  vote: (id, voteData) => api.post(`/polls/${id}/vote`, voteData),
  getResults: (id) => api.get(`/polls/${id}/results`),
  getMyPolls: () => api.get('/polls/my'),
  closePoll: (id) => api.put(`/polls/${id}/close`),
};

export default api;