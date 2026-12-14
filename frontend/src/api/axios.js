import axios from "axios";

// The ONE axios instance for the whole app.
export const API_BASE_URL = "http://localhost:8080";

const api = axios.create({ baseURL: API_BASE_URL });

// Attach the JWT (saved at login) to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the token is expired/invalid the backend answers 401: clear it and go to login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthCall = error.config?.url?.startsWith("/api/auth/");
    if (error.response?.status === 401 && !isAuthCall && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.assign("/login");
    }
    return Promise.reject(error);
  }
);

// Turns an uploaded image path like "/uploads/abc.jpg" into a full URL.
export function imageUrl(path) {
  if (!path) return "";
  return path.startsWith("http") ? path : API_BASE_URL + path;
}

// Best human-readable message from an axios error.
export function errorMessage(error, fallback = "Something went wrong") {
  const data = error?.response?.data;
  if (data?.errors) return Object.values(data.errors).join(". ");
  if (data?.message) return data.message;
  if (!error?.response) return "Cannot reach the server. Is the backend running on port 8080?";
  return fallback;
}

export default api;
