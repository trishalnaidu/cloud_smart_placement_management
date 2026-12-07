import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cspm_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('cspm_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth Service
export const authService = {
  login: async (email: string, password: string, role: string) => {
    // Mock implementation - replace with: return apiClient.post('/auth/login', { email, password, role });
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: { token: 'mock-jwt-token', user: { email, role, name: 'Mock User' } } }), 500);
    });
  },
  register: async (data: Record<string, unknown>) => {
    return apiClient.post('/auth/register', data);
  },
  logout: () => {
    localStorage.removeItem('cspm_token');
  },
};

// Student Service
export const studentService = {
  getProfile: () => apiClient.get('/students/profile'),
  updateProfile: (data: Record<string, unknown>) => apiClient.put('/students/profile', data),
  getApplications: () => apiClient.get('/students/applications'),
  applyJob: (jobId: string) => apiClient.post(`/students/apply/${jobId}`),
  uploadResume: (file: File) => {
    const formData = new FormData();
    formData.append('resume', file);
    return apiClient.post('/students/resume', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
};

// Job Service
export const jobService = {
  getJobs: (filters?: Record<string, unknown>) => apiClient.get('/jobs', { params: filters }),
  getJob: (id: string) => apiClient.get(`/jobs/${id}`),
  createJob: (data: Record<string, unknown>) => apiClient.post('/jobs', data),
  updateJob: (id: string, data: Record<string, unknown>) => apiClient.put(`/jobs/${id}`, data),
  deleteJob: (id: string) => apiClient.delete(`/jobs/${id}`),
};

// Institution Service
export const institutionService = {
  getStudents: () => apiClient.get('/institutions/students'),
  verifyStudent: (studentId: string) => apiClient.post(`/institutions/verify/${studentId}`),
  getDrives: () => apiClient.get('/institutions/drives'),
  getReports: () => apiClient.get('/institutions/reports'),
};

// Admin Service
export const adminService = {
  getUsers: () => apiClient.get('/admin/users'),
  getInstitutions: () => apiClient.get('/admin/institutions'),
  getCompanies: () => apiClient.get('/admin/companies'),
  getAuditLogs: () => apiClient.get('/admin/audit-logs'),
  getAnalytics: () => apiClient.get('/admin/analytics'),
};

export default apiClient;
