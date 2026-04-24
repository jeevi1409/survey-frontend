import client from './client';

export const getLeads = (params) => client.get('/leads', { params });
export const getLead = (id) => client.get(`/leads/${id}`);
export const createLead = (data) => client.post('/leads', data);
export const updateLead = (id, data) => client.put(`/leads/${id}`, data);
export const deleteLead = (id) => client.delete(`/leads/${id}`);
export const assignLead = (id, surveyorId) =>
  client.post(`/leads/${id}/assign`, { surveyorId });

export const importLeads = (fileUri, fileName) => {
  const formData = new FormData();
  formData.append('file', {
    uri: fileUri,
    name: fileName || 'leads.xlsx',
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  return client.post('/leads/import/excel', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};