import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/v1",
});

// Ye automatically har request ke saath Token bhejega
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("neonchat_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;