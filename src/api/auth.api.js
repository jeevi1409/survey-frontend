import client from './client';

// ✅ LOGIN
export const login = (data) => client.post('/auth/login', data);

// ✅ OTP
export const sendOTP = (mobile) => client.post('/auth/send-otp', { mobile });
export const verifyOTP = (data) => client.post('/auth/verify-otp', data);

// ✅ USER
export const getMe = () => client.get('/auth/me');
export const logout = () => client.post('/auth/logout');

// ✅ ADMIN / USERS
export const getUsers = (params) => client.get('/auth/users', { params });
export const createUser = (data) => client.post('/auth/register', data);
export const updateUser = (id, data) => client.put(`/auth/users/${id}`, data);

// ✅ FCM
export const updateFCMToken = (fcmToken) =>
  client.put('/auth/fcm-token', { fcmToken });