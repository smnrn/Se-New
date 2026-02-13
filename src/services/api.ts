// API Configuration
const API_BASE_URL = typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL 
  ? import.meta.env.VITE_API_BASE_URL 
  : 'http://localhost:8000/api';

// Helper function for API requests
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('auth_token');
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Auth API
export const authAPI = {
  login: (username: string, password: string) =>
    apiRequest<{ token: string; user: any; role: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  logout: () =>
    apiRequest('/auth/logout', {
      method: 'POST',
    }),

  getCurrentUser: () =>
    apiRequest<any>('/auth/me'),
};

// Application Form API
export const applicationAPI = {
  // Get application by ID
  getApplication: (id: string) =>
    apiRequest<any>(`/applications/${id}`),

  // Create new application
  createApplication: () =>
    apiRequest<{ id: string }>('/applications', {
      method: 'POST',
    }),

  // Update personal background
  updatePersonalBackground: (id: string, data: any) =>
    apiRequest(`/applications/${id}/personal`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Update educational background
  updateEducationalBackground: (id: string, data: any) =>
    apiRequest(`/applications/${id}/educational`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Update employment background
  updateEmploymentBackground: (id: string, data: any) =>
    apiRequest(`/applications/${id}/employment`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Update trainings and references
  updateTrainingsReferences: (id: string, data: any) =>
    apiRequest(`/applications/${id}/trainings`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Update certification
  updateCertification: (id: string, data: any) =>
    apiRequest(`/applications/${id}/certification`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Upload photo
  uploadPhoto: (id: string, photo: File) => {
    const formData = new FormData();
    formData.append('photo', photo);

    return fetch(`${API_BASE_URL}/applications/${id}/photo`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
      },
      body: formData,
    }).then(res => res.json());
  },

  // Submit application
  submitApplication: (id: string) =>
    apiRequest(`/applications/${id}/submit`, {
      method: 'POST',
    }),
};

// Admin API
export const adminAPI = {
  // Get all applicants with filters
  getApplicants: (params?: {
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.status) queryParams.append('status', params.status);
    if (params?.search) queryParams.append('search', params.search);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const queryString = queryParams.toString();
    return apiRequest<{
      data: any[];
      total: number;
      page: number;
      totalPages: number;
    }>(`/admin/applicants${queryString ? `?${queryString}` : ''}`);
  },

  // Get single applicant details
  getApplicantDetails: (id: string) =>
    apiRequest<any>(`/admin/applicants/${id}`),

  // Update applicant status
  updateApplicantStatus: (id: string, status: string, data?: any) =>
    apiRequest(`/admin/applicants/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, ...data }),
    }),

  // Schedule interview
  scheduleInterview: (id: string, data: {
    type: 'online' | 'facetoface';
    dateTime: string;
    meetingLink?: string;
    venueAddress?: string;
  }) =>
    apiRequest(`/admin/applicants/${id}/schedule-interview`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Schedule exam
  scheduleExam: (id: string, data: {
    dateTime: string;
    venueAddress: string;
    roomNumber?: string;
    notes?: string;
  }) =>
    apiRequest(`/admin/applicants/${id}/schedule-exam`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Get dashboard stats
  getDashboardStats: () =>
    apiRequest<{
      totalApplicants: number;
      applied: number;
      interview: number;
      exam: number;
      hired: number;
      rejected: number;
      reconsidered: number;
    }>('/admin/dashboard/stats'),

  // Get recent activities
  getRecentActivities: () =>
    apiRequest<any[]>('/admin/dashboard/activities'),
};

// Applicant Portal API
export const applicantAPI = {
  // Get applicant's own application status
  getMyApplication: () =>
    apiRequest<any>('/applicant/application'),

  // Request reconsideration
  requestReconsideration: (applicationId: string) =>
    apiRequest(`/applicant/application/${applicationId}/reconsideration`, {
      method: 'POST',
    }),
};

export default {
  auth: authAPI,
  application: applicationAPI,
  admin: adminAPI,
  applicant: applicantAPI,
};