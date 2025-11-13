import axios from "axios";

// Base Axios instance
const api = axios.create({
  baseURL: "http://localhost:3000/api", // adjust as needed
});

// ✅ Automatically add token to headers if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Register function
export const registerUser = async (data: {
  name: string;
  username: string;
  password: string;
}) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};

export const loginUser = async (data: { username: string; password: string }) => {
  const res = await api.post("/auth/login", data);
  return res.data; // { success, token, user }
};


export default api;
