import client from './client';

export const getManagerDashboard = (params) =>
  client.get('/dashboard/manager', { params });
export const getStakeholderDashboard = () =>
  client.get('/dashboard/stakeholder');
export const getSurveyorDashboard = () =>
  client.get('/dashboard/surveyor');