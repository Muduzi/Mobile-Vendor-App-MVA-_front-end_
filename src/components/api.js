import axios from "axios";
import * as SecureStorage from 'expo-secure-store';

const api = axios.create({
    baseURL: 'http://192.168.179.29:8030/',
    headers: {
        'Content-Type': 'multipart/form-data',
    },
});

api.interceptors.request.use(
    async (config) => {
        const token = await SecureStorage.getItemAsync(`access`);

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Changed: register as a response interceptor (not request)
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && ! originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refreshToken =  await SecureStorage.getItemAsync(`refresh`);
                const response = await axios.post(`${api.defaults.baseURL}token/refresh/`, {
                    refresh: refreshToken,
                });

                const { access } = response.data;
                await SecureStorage.setItemAsync('access', access);
                originalRequest.headers.Authorization = `Bearer ${access}`;
                return api(originalRequest);
            }catch (refreshError) {
                console.log(`refresh error ===============================${refreshError}`);
                await SecureStorage.deleteItemAsync(['access', 'refresh']);

                return Promise.reject
            }
        }
    }
);

export default api;
// Response interceptor to handle token refresh
