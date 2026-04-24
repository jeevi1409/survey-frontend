import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/formatters';

const SurveyCard = ({ survey, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <View style={styles.row}>
      <Text style={styles.id}>{survey.surveyId}</Text>
      <Text style={styles.date}>{formatDate(survey.scheduledDate)}</Text>
    </View>
    <Text style={styles.customer}>{survey.lead?.customerName || '-'}</Text>
    <Text style={styles.address} numberOfLines={1}>{survey.lead?.address || '-'}</Text>
    <View style={styles.footer}>
      <StatusBadge status={survey.status} />
      {survey.assignedSurveyor && (
        <Text style={styles.surveyor}>👤 {survey.assignedSurveyor.name}</Text>
      )}
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  id: { fontSize: 12, color: '#6B7280', fontWeight: '600' },
  date: { fontSize: 12, color: '#3B82F6', fontWeight: '500' },
  customer: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 2 },
  address: { fontSize: 12, color: '#9CA3AF', marginBottom: 8 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  surveyor: { fontSize: 12, color: '#6B7280' },
});

export default SurveyCard;