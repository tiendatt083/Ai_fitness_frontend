import axios from "axios";

// Base URL can be overridden via Vite env: VITE_API_URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
});

// Attach JWT token from localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const register = (payload) => api.post("/auth/register", payload);
export const login = (email, password) =>
  api.post(
    "/auth/login",
    new URLSearchParams({ username: email, password }),
    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );
export const getCurrentUser = () => api.get("/auth/me");

// Analysis & AI endpoints
export const analyzeBody = (payload) => api.post("/analyze-body", payload);
export const generateBodyComment = (payload) => api.post("/analyze-body/comment", payload);
export const generateWorkout = (payload) =>
  api.post("/generate-workout", payload);
export const generateMeal = (payload) => api.post("/generate-meal", payload);
export const generateHealthTips = (payload) =>
  api.post("/generate-health-tips", payload);

export default api;

