import axios from "axios";

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || "";
const apiBaseUrl = rawBaseUrl.trim().replace(/\/+$/, "");

export const apiClient = axios.create({
    baseURL: apiBaseUrl,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
});
