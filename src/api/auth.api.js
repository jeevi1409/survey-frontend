import client from './client';

export const login = (data) => client.post('/auth/login', data);
export const sendOTP = (mobile) => client.post('/auth/send-otp', { mobile });
export const verifyOTP = (data) => client.post('/auth/verify-otp', data);
export const getMe = () => client.get('/auth/me');
export const logout = () => client.post('/auth/logout');
export const getUsers = (params) => client.get('/auth/users', { params });
export const createUser = (data) => client.post('/auth/register', data);
export const updateUser = (id, data) => client.put(`/auth/users/${id}`, data);
export const updateFCMToken = (fcmToken) => client.put('/auth/fcm-token', { fcmToken });