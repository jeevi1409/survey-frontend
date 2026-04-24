import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import StatusBadge from './StatusBadge';
import { formatTime } from '../utils/formatters';

const AttendanceCard = ({ record }) => (
  <View style={styles.card}>
    <View style={styles.row}>
      <Text style={styles.name}>{record.workerName}</Text>
      <StatusBadge status={record.status} />
    </View>
    <Text style={styles.id}>ID: {record.workerId}</Text>
    <View style={styles.times}>
      <Text style={styles.time}>In: {formatTime(record.checkInTime)}</Text>
      <Text style={styles.time}>Out: {record.checkOutTime ? formatTime(record.checkOutTime) : 'Active'}</Text>
    </View>
    {record.siteLocation && <Text style={styles.site}>📍 {record.siteLocation}</Text>}
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  name: { fontSize: 15, fontWeight: '700', color: '#111827' },
  id: { fontSize: 12, color: '#6B7280', marginBottom: 6 },
  times: { flexDirection: 'row', gap: 16 },
  time: { fontSize: 12, color: '#374151' },
  site: { fontSize: 12, color: '#9CA3AF', marginTop: 4 },
});

export default AttendanceCard;