import axios from 'axios';
import { API_BASE_URL, authHeader, SESSION_EXPIRED, TOKEN_KEY } from '../services/api';

// Frontend API client only (no MongoDB client-side)
const apiBaseUrl = `${API_BASE_URL}/api`;

export const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  Object.assign(config.headers, authHeader());
  return config;
});

api.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401 && localStorage.getItem(TOKEN_KEY)) window.dispatchEvent(new Event(SESSION_EXPIRED));
  return Promise.reject(error);
});
