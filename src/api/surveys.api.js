import client from './client';

export const getSurveys = (params) => client.get('/surveys', { params });
export const getSurvey = (id) => client.get(`/surveys/${id}`);
export const scheduleSurvey = (data) => client.post('/surveys', data);
export const startSurvey = (id, coords) =>
  client.put(`/surveys/${id}/start`, coords);
export const reassignSurvey = (id, surveyorId) =>
  client.put(`/surveys/${id}/reassign`, { surveyorId });

export const submitSurvey = (id, data, imageUris = []) => {
  const formData = new FormData();
  Object.entries(data).forEach(([k, v]) => {
    if (v !== undefined && v !== null) formData.append(k, v);
  });
  imageUris.forEach((uri, i) => {
    const ext = uri.split('.').pop() || 'jpg';
    formData.append('images', {
      uri,
      name: `site_image_${i}.${ext}`,
      type: `image/${ext}`,
    });
  });
  return client.put(`/surveys/${id}/submit`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};