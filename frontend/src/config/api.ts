const defaultApiUrl = import.meta.env.DEV
  ? 'http://localhost:4242'
  : 'https://backend-1v3w.onrender.com';
const rawApiUrl = (import.meta.env.VITE_API_URL || defaultApiUrl).replace(/\/+$/, '');

export const API_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;
