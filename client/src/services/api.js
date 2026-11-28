/**
 * templAte API Client
 * Wraps fetch with automatic Bearer token injection and error parsing
 */

const API_BASE = '/api';

export function getStoredToken() {
  return localStorage.getItem('template_token');
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem('template_token', token);
  } else {
    localStorage.removeItem('template_token');
  }
}

async function request(endpoint, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  // Handle binary responses (e.g. zip download)
  if (options.responseType === 'blob') {
    if (!response.ok) {
      const err = await response.json().catch(() => ({ error: 'Download failed' }));
      throw new Error(err.error || `HTTP ${response.status}`);
    }
    return response.blob();
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error || data.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const api = {
  // Auth
  register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  forgotPassword: (body) => request('/auth/forgot-password', { method: 'POST', body: JSON.stringify(body) }),
  resetPassword: (body) => request('/auth/reset-password', { method: 'POST', body: JSON.stringify(body) }),
  getMe: () => request('/auth/me'),
  updateProfile: (body) => request('/auth/profile', { method: 'PUT', body: JSON.stringify(body) }),

  // Templates & Generator
  getCatalog: () => request('/templates/catalog'),
  parseRequirements: (query) => request('/templates/parse-requirements', { method: 'POST', body: JSON.stringify({ query }) }),
  validateCompatibility: (framework, components) => request('/templates/validate', { method: 'POST', body: JSON.stringify({ framework, components }) }),
  generateProject: (payload) => request('/templates/generate', { method: 'POST', body: JSON.stringify(payload) }),
  downloadZip: (files, projectName) =>
    request('/templates/download-zip', {
      method: 'POST',
      body: JSON.stringify({ files, projectName }),
      responseType: 'blob'
    }),

  // Saved Templates
  saveTemplate: (body) => request('/templates/saved', { method: 'POST', body: JSON.stringify(body) }),
  getSavedTemplates: () => request('/templates/saved'),
  deleteSavedTemplate: (id) => request(`/templates/saved/${id}`, { method: 'DELETE' }),

  // History
  getHistory: () => request('/history'),
  deleteHistoryItem: (id) => request(`/history/${id}`, { method: 'DELETE' }),

  // Online Compiler & Execution
  executeCode: ({ language, code, stdin, files }) =>
    request('/compiler/execute', {
      method: 'POST',
      body: JSON.stringify({ language, code, stdin, files })
    })
};
