import { FALLBACK_NEWS } from '../data/newsData';
import { getCachedValue, setCachedValue } from '../utils/cache';
import { ApiError, apiRequest, isLiveApiConfigured } from './apiClient';
import { mockApi } from './mockApi';

const requireLiveAuthBackend = () => {
  if (!isLiveApiConfigured()) {
    throw new ApiError(
      'Authentication and admin endpoints require a live backend. Configure VITE_API_BASE_URL in client/.env.',
      503
    );
  }
};

export const schoolApi = {
  async submitAdmission(formData) {
    if (!isLiveApiConfigured()) {
      return mockApi.submitAdmission();
    }
    return apiRequest('/admissions', { method: 'POST', body: formData });
  },

  async getAdmissionStatus(applicationNumber) {
    const clean = String(applicationNumber || '').trim().toUpperCase();
    if (!isLiveApiConfigured()) {
      return mockApi.getAdmissionStatus(clean);
    }
    return apiRequest(`/admissions/status/${encodeURIComponent(clean)}`);
  },

  async submitEnquiry(payload) {
    if (!isLiveApiConfigured()) {
      return mockApi.submitForm('Thank you. Our admissions desk will contact you shortly.');
    }
    return apiRequest('/enquiries', { method: 'POST', body: payload });
  },

  async scheduleCampusVisit(payload) {
    if (!isLiveApiConfigured()) {
      return mockApi.submitForm('Campus visit request confirmed.');
    }
    return apiRequest('/campus-visits', { method: 'POST', body: payload });
  },

  async submitContact(payload) {
    if (!isLiveApiConfigured()) {
      return mockApi.submitForm(
        'Your message has been received. We will respond within 1 working day.'
      );
    }
    return apiRequest('/contact', { method: 'POST', body: payload });
  },

  async submitCareerApplication(formData) {
    if (!isLiveApiConfigured()) {
      return mockApi.submitForm('Career application submitted successfully.');
    }
    return apiRequest('/careers', { method: 'POST', body: formData });
  },

  async fetchNews(category = '') {
    const cacheKey = `news:${category || 'all'}`;
    const cached = getCachedValue(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const response = isLiveApiConfigured()
        ? await apiRequest(`/news${category ? `?category=${encodeURIComponent(category)}` : ''}`)
        : await mockApi.getNews(category);
      const items = Array.isArray(response?.data) && response.data.length > 0
        ? response.data
        : FALLBACK_NEWS;
      setCachedValue(cacheKey, items);
      return items;
    } catch {
      return category
        ? FALLBACK_NEWS.filter((item) => item.category === category)
        : FALLBACK_NEWS;
    }
  },

  async login(credentials) {
    requireLiveAuthBackend();
    return apiRequest('/auth/login', { method: 'POST', body: credentials });
  },

  async register(payload) {
    requireLiveAuthBackend();
    return apiRequest('/auth/register', { method: 'POST', body: payload });
  },

  async getMe(token) {
    requireLiveAuthBackend();
    return apiRequest('/auth/me', { token });
  },

  async getParentPortal(token) {
    requireLiveAuthBackend();
    return apiRequest('/portal/parent', { token });
  },

  async getStudentPortal(token) {
    requireLiveAuthBackend();
    return apiRequest('/portal/student', { token });
  },

  async getStaffPortal(token) {
    requireLiveAuthBackend();
    return apiRequest('/portal/staff', { token });
  },

  async getAdminDashboard(token) {
    requireLiveAuthBackend();
    return apiRequest('/admin/dashboard', { token });
  },

  async getAdminAdmissions(token) {
    requireLiveAuthBackend();
    return apiRequest('/admin/admissions?limit=100', { token });
  },

  async updateAdminAdmissionStatus(token, id, status) {
    requireLiveAuthBackend();
    return apiRequest(`/admin/admissions/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      token,
      body: { status },
    });
  },

  async downloadAdminDocument(token, id, docKey) {
    requireLiveAuthBackend();
    return apiRequest(
      `/admin/admissions/${encodeURIComponent(id)}/documents/${encodeURIComponent(docKey)}`,
      { token, responseType: 'blob' }
    );
  },

  async getAdminEnquiries(token) {
    requireLiveAuthBackend();
    return apiRequest('/admin/enquiries?limit=100', { token });
  },

  async getAdminCampusVisits(token) {
    requireLiveAuthBackend();
    return apiRequest('/admin/campus-visits?limit=100', { token });
  },

  async getAdminContactMessages(token) {
    requireLiveAuthBackend();
    return apiRequest('/admin/contact-messages?limit=100', { token });
  },

  async getAdminCareers(token) {
    requireLiveAuthBackend();
    return apiRequest('/admin/careers?limit=100', { token });
  },

  async getAdminUsers(token) {
    requireLiveAuthBackend();
    return apiRequest('/admin/users', { token });
  },

  async createAdminUser(token, payload) {
    requireLiveAuthBackend();
    return apiRequest('/admin/users', { method: 'POST', token, body: payload });
  },
};
