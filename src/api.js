
import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.DEV
      ? "http://localhost:9394"
      : "https://spring-boot-restaurant-backend.onrender.com"),
});

export default api;
