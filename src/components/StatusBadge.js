import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { statusColor, statusLabel } from '../utils/formatters';

const StatusBadge = ({ status }) => (
  <View style={[styles.badge, { backgroundColor: statusColor(status) + '22', borderColor: statusColor(status) + '44' }]}>
    <Text style={[styles.text, { color: statusColor(status) }]}>{statusLabel(status)}</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20, borderWidth: 1, alignSelf: 'flex-start' },
  text: { fontSize: 11, fontWeight: '600' },
});

export default StatusBadge;