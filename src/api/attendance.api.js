import client from './client';

export const getAttendance = (params) => client.get('/attendance', { params });
export const checkIn = (data) => client.post('/attendance/checkin', data);
export const checkOut = (id, coords) =>
  client.put(`/attendance/${id}/checkout`, coords);
export const updateAttendance = (id, data) =>
  client.put(`/attendance/${id}`, data);
export const swapEngineer = (data) =>
  client.post('/attendance/swap-engineer', data);