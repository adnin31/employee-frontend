import axios from 'axios';

export const apiClient = axios.create({
    baseURL: 'http://localhost:7000/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor to include JWT
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor to handle 401 Unauthorized
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('access_token');
            // Simple redirect for the prototype
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);
