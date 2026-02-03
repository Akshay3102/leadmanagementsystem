import axios from "axios";
import { useAuth } from "../store/authStore";

const api = axios.create({
    baseURL: "http://localhost:5000/api"
});

api.interceptors.request.use((config) => {
    const token = useAuth.getState().token;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default api;
