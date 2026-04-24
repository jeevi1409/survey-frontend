import client, { BASE_URL } from './client';
import * as SecureStore from 'expo-secure-store';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

const ENDPOINTS = {
  surveyStatus: '/reports/survey-status',
  surveyorPerformance: '/reports/surveyor-performance',
  disputes: '/reports/disputes',
  outOfScope: '/reports/out-of-scope',
  attendance: '/reports/attendance',
  engineerActivity: '/reports/engineer-activity',
};

// Download report and open share sheet
export const downloadReport = async (type, format = 'excel', params = {}) => {
  const token = await SecureStore.getItemAsync('token');
  const query = new URLSearchParams({ format, token, ...params }).toString();
  const url = `${BASE_URL}${ENDPOINTS[type]}?${query}`;
  const ext = format === 'pdf' ? 'pdf' : 'xlsx';
  const fileName = `${type}_report.${ext}`;
  const fileUri = FileSystem.documentDirectory + fileName;

  const result = await FileSystem.downloadAsync(url, fileUri);
  if (result.status !== 200) throw new Error('Download failed');

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(result.uri, {
      mimeType:
        ext === 'pdf'
          ? 'application/pdf'
          : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      dialogTitle: `${fileName}`,
      UTI: ext === 'pdf' ? 'com.adobe.pdf' : 'org.openxmlformats.spreadsheetml.sheet',
    });
  }
  return result.uri;
};