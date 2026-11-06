// address - 1001
//json
// cookies ,credentails

import axios from "axios";

const rawBaseURL = import.meta.env.VITE_API_URL || 'http://localhost:1001/';
const formattedBaseURL = rawBaseURL.endsWith('/') ? rawBaseURL : `${rawBaseURL}/`;

export const axiosInstance = axios.create({
    baseURL: formattedBaseURL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});