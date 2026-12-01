const rawApiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:4242').replace(/\/+$/, '');

export const API_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;
