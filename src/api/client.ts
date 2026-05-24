// src/api/client.ts
import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import NetInfo from '@react-native-community/netinfo';

const API_BASE_URL = 'https://fakeapifordevs.vercel.app/api/food';

// ── Create Instance ───────────────────────────────────
const apiClient: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000, // 30s for mobile networks
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        "X-Demo-Key": "dk_a5774d43b60845aa"
    },

});




// ── Request Interceptor ───────────────────────────────
apiClient.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        // Check network connectivity
        const netInfo = await NetInfo.fetch();
        if (!netInfo.isConnected) {
            return Promise.reject(new Error('No internet connection'));
        }


        // Device / App metadata
        config.headers['X-Platform'] = 'mobile';
        config.headers['X-App-Version'] = '1.0.0'; // from Constants.manifest.version

        // Log in dev
        if (__DEV__) {
            console.log(`📤 [${config.method?.toUpperCase()}] ${config.url}`, config.params || config.data);
        }

        return config;
    },
    (error: AxiosError) => {
        if (__DEV__) console.error('📤 Request Error:', error);
        return Promise.reject(error);
    }
);

// ── Response Interceptor ──────────────────────────────
apiClient.interceptors.response.use(
    (response) => {
        if (__DEV__) {
            console.log(`📥 [${response.status}] ${response.config.url}`);
        }
        return response;
    },
    async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        if (!originalRequest) {
            return Promise.reject(error);
        }


        // ── 500+ Server Errors ────────────────────────────
        if (error.response?.status && error.response.status >= 500) {
            // we update the later
        }

        // ── Network / Timeout Errors ──────────────────────
        if (!error.response) {
            if (error.code === 'ECONNABORTED') {
                console.error('⏱️ Request timeout');
            } else {
                console.error('📡 Network error');
            }
        }

        // Standardized error object for React Query
        const apiError = {
            message: (error.response?.data as any)?.message || error.message || 'Something went wrong',
            status: error.response?.status || 0,
            data: error.response?.data,
        };

        return Promise.reject(apiError);
    }
);

export default apiClient;