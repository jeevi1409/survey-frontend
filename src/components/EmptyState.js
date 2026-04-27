import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const EmptyState = ({ message = 'No data found', icon = '📭' }) => (
  <View style={styles.container}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={styles.message}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  icon: { fontSize: 48, marginBottom: 12 },
  message: { fontSize: 15, color: '#9CA3AF', fontWeight: '500' },
});

export default EmptyState;