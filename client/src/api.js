// client/src/api.js
import axios from "axios";
const api = axios.create({ baseURL: "http://localhost:3000/api", timeout: 8000 });
// Turn every failed request into one readable message
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const text = error.response?.data?.error ?? "Cannot reach the server on port 3000";
    return Promise.reject(new Error(text));
  }
);
export default api;
