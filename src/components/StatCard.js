import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StatCard = ({ label, value, color = '#3B82F6', small }) => (
  <View style={[styles.card, small && styles.small]}>
    <Text style={[styles.value, { color }]}>{value ?? '-'}</Text>
    <Text style={styles.label}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flex: 1, backgroundColor: '#fff', borderRadius: 12,
    padding: 16, margin: 6, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
    minWidth: 100,
  },
  small: { padding: 12 },
  value: { fontSize: 26, fontWeight: '700', marginBottom: 4 },
  label: { fontSize: 12, color: '#6B7280', textAlign: 'center' },
});

export default StatCard;