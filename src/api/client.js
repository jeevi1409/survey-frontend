import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// ─── Change this to your machine's IP when testing on a real device ───────────
// For Android emulator use: http://10.0.2.2:5000/api
// For iOS simulator use:    http://localhost:5000/api
// For real device use:      http://<YOUR_LOCAL_IP>:5000/api
export const BASE_URL = 'http://10.0.2.2:5000/api';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
client.interceptors.request.use(async (config) => {
  try {
    const token = await SecureStore.getItemAsync('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  } catch (_) {}
  return config;
});

// Global response error handler
client.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message || err.message || 'Network error';
    return Promise.reject(new Error(message));
  }
);

export default client;