
import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.DEV
      ? "http://localhost:9394"
      : "https://spring-boot-restaurant-backend.onrender.com"),
});
console.log("Backend URL:", api.defaults.baseURL);
export default api;
