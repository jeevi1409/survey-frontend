import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import StatusBadge from './StatusBadge';
import { priorityColor } from '../utils/formatters';

const LeadCard = ({ lead, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <View style={styles.row}>
      <Text style={styles.id}>{lead.leadId}</Text>
      <View style={[styles.priority, { backgroundColor: priorityColor(lead.priority) + '22' }]}>
        <Text style={[styles.priorityText, { color: priorityColor(lead.priority) }]}>
          {lead.priority?.toUpperCase()}
        </Text>
      </View>
    </View>
    <Text style={styles.name}>{lead.customerName}</Text>
    <Text style={styles.sub} numberOfLines={1}>{lead.address}</Text>
    <View style={styles.footer}>
      <StatusBadge status={lead.status} />
      {lead.surveyType ? <Text style={styles.type}>{lead.surveyType}</Text> : null}
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  id: { fontSize: 12, color: '#6B7280', fontWeight: '600' },
  priority: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  priorityText: { fontSize: 10, fontWeight: '700' },
  name: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 2 },
  sub: { fontSize: 12, color: '#9CA3AF', marginBottom: 8 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  type: { fontSize: 11, color: '#6B7280', backgroundColor: '#F3F4F6', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
});

export default LeadCard;