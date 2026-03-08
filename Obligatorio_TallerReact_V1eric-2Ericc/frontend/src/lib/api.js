import axios from "axios";

const API_BASE_URL = "https://api-react-taller-production.up.railway.app/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
};


export const localsAPI = {
  getAll: (params) => api.get("/locals", { params }),
  getById: (id) => api.get(`/locals/${id}`),
  create: (data) => api.post("/locals", data),
  createReview: (id, data) => api.post(`/locals/${id}/reviews`, data),
};


export const dishesAPI = {
  getAll: (params) => api.get("/dishes", { params }),
  getById: (id) => api.get(`/dishes/${id}`),
  create: (data) => api.post("/dishes", data),
  createReview: (id, data) => api.post(`/dishes/${id}/reviews`, data),
};


export const usersAPI = {
  getById: (id) => api.get(`/users/${id}`),
};

export default api;