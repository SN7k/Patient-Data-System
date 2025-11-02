import axios from 'axios';

// Create axios instance with base configuration
const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Backend server URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API functions
export const authAPI = {
  login: async (username, password) => {
    const response = await API.post('/auth/login', { username, password });
    return response.data;
  },
};

// Patient API functions
export const patientAPI = {
  getAll: () => API.get('/patients'),
  getById: (id) => API.get(`/patients/${id}`),
  create: (data) => API.post('/patients/register-patient', data),
  update: (id, data) => API.put(`/patients/${id}`, data),
  delete: (id) => API.delete(`/patients/${id}`),
  search: (query) => API.get(`/patients/search?q=${query}`),
};

// Doctor API functions
export const doctorAPI = {
  getAll: () => API.get('/doctors'),
  getById: (id) => API.get(`/doctors/${id}`),
  create: (data) => API.post('/doctors/create-doctor', data),
  update: (id, data) => API.put(`/doctors/update-doctor/${id}`, data),
  delete: (id) => API.delete(`/doctors/delete-doctor/${id}`),
};

// Medicine API functions
export const medicineAPI = {
  getAll: () => API.get('/medicines'),
  getById: (id) => API.get(`/medicines/${id}`),
  create: (data) => API.post('/medicines/create-medicine', data),
  update: (id, data) => API.put(`/medicines/update-medicine/${id}`, data),
  delete: (id) => API.delete(`/medicines/delete-medicine/${id}`),
  search: (query) => API.get(`/medicines/search?q=${query}`),
};

// Prescription API functions
export const prescriptionAPI = {
  getAll: () => API.get('/prescriptions'),
  getById: (id) => API.get(`/prescriptions/${id}`),
  create: (data) => API.post('/prescriptions/create-prescription', data),
  getByPatient: (patientId) => API.get(`/prescriptions/patient/${patientId}`),
  getByDoctor: (doctorId) => API.get(`/prescriptions/doctor/${doctorId}`),
};

// User API functions
export const userAPI = {
  getAll: () => API.get('/users'),
  getById: (id) => API.get(`/users/${id}`),
  create: (data) => API.post('/users', data),
  update: (id, data) => API.put(`/users/${id}`, data),
  delete: (id) => API.delete(`/users/${id}`),
  getByRole: (role) => API.get(`/users/role/${role}`),
};

export default API;
