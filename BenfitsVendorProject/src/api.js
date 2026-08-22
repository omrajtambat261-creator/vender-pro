import axios from "axios";
import { getToken, logout } from "./auth";

export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      logout();
      window.dispatchEvent(new Event("sessionchange"));
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (data) => api.post("/auth/login", data),
};

export const vendorApi = {
  all: () => api.get("/vendors"),
  approved: () => api.get("/vendors/approved"),
  pending: () => api.get("/vendors/pending"),
  get: (id) => api.get(`/vendors/${id}`),
  register: (data) => api.post("/vendors/register", data),
  update: (id, data) => api.put(`/vendors/${id}`, data),
  remove: (id) => api.delete(`/vendors/${id}`),
  approve: (id) => api.put(`/admin/vendors/${id}/approve`),
  reject: (id) => api.put(`/admin/vendors/${id}/reject`),
  searchCity: (city) => api.get(`/vendors/city/${encodeURIComponent(city)}`),
};

export const customerApi = {
  all: () => api.get("/customers"),
  get: (id) => api.get(`/customers/${id}`),
  register: (data) => api.post("/customers/register", data),
  update: (id, data) => api.put(`/customers/${id}`, data),
  remove: (id) => api.delete(`/customers/${id}`),
};

export const categoryApi = {
  all: () => api.get("/categories"),
  get: (id) => api.get(`/categories/${id}`),
  create: (data) => api.post("/categories", data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  remove: (id) => api.delete(`/categories/${id}`),
};

export const productApi = {
  // All projects - admin
  all: () => api.get("/products"),

  // Public projects - customers/visitors
  public: () => api.get("/products/public"),

  // Single project
  get: (id) => api.get(`/products/${id}`),

  // Vendor/company projects
  vendor: (id) => api.get(`/products/vendor/${id}`),

  // Category projects
  category: (id) => api.get(`/products/category/${id}`),

  // Create project
  create: (data, vendorId, categoryId) =>
    api.post(
      `/products?vendorId=${vendorId}&categoryId=${categoryId}`,
      data
    ),

  // Update project
  update: (id, data) =>
    api.put(`/products/${id}`, data),

  // Delete project
  remove: (id) =>
    api.delete(`/products/${id}`),

  // Search projects
  search: (name) =>
    api.get(`/products/search?name=${encodeURIComponent(name)}`),
};

export const inquiryApi = {
  all: () => api.get("/inquiries"),
  vendor: (id) => api.get(`/inquiries/vendor/${id}`),
  customer: (id) => api.get(`/inquiries/customer/${id}`),
  create: (data, customerId, vendorId) =>
    api.post(
      `/inquiries?customerId=${customerId}&vendorId=${vendorId}`,
      data
    ),
  status: (id, status) =>
    api.put(`/inquiries/${id}/status?status=${encodeURIComponent(status)}`),
};

export default api;
