import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://repovisionai.onrender.com",
  timeout: 120000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong. Please try again.";
    return Promise.reject(new Error(message));
  }
);

export const analyzeRepository = async (payload) => {
  const response = await api.post("/api/analyze", payload);
  return response.data;
};

export default api;
