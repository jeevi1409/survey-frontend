import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getLead, deleteLead } from '../../api/leads.api';
import StatusBadge from '../../components/StatusBadge';
import { formatDate, priorityColor } from '../../utils/formatters';

const Row = ({ label, value }) => (
  <View style={s.row}><Text style={s.label}>{label}</Text><Text style={s.val}>{value || '-'}</Text></View>
);

const LeadDetailScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [lead, setLead] = useState(null);

  useEffect(() => {
    getLead(id).then((r) => setLead(r.data.data)).catch(() => {});
  }, [id]);

  const handleDelete = () =>
    Alert.alert('Delete Lead', 'This cannot be undone.', [
      { text: 'Cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        await deleteLead(id);
        navigation.goBack();
      }},
    ]);

  if (!lead) return null;

  return (
    <ScrollView style={s.screen}>
      <View style={s.hero}>
        <Text style={s.id}>{lead.leadId}</Text>
        <StatusBadge status={lead.status} />
      </View>
      <Text style={s.name}>{lead.customerName}</Text>
      <View style={[s.priorityPill, { backgroundColor: priorityColor(lead.priority) + '22' }]}>
        <Text style={[s.priorityTxt, { color: priorityColor(lead.priority) }]}>{lead.priority?.toUpperCase()} PRIORITY</Text>
      </View>

      <View style={s.card}>
        <Row label="Contact" value={lead.customerContact} />
        <Row label="Email" value={lead.customerEmail} />
        <Row label="Address" value={lead.address} />
        <Row label="Survey Type" value={lead.surveyType} />
        <Row label="Lead Source" value={lead.leadSource} />
        <Row label="Created" value={formatDate(lead.createdAt)} />
        <Row label="Assigned To" value={lead.assignedSurveyor?.name} />
        <Row label="Notes" value={lead.notes} />
      </View>

      <View style={s.actions}>
        <TouchableOpacity style={s.primaryBtn} onPress={() => navigation.navigate('AssignLead', { lead })}>
          <Text style={s.primaryTxt}>Assign Surveyor</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.secondaryBtn} onPress={() => navigation.navigate('ScheduleSurvey', { leadId: lead._id })}>
          <Text style={s.secondaryTxt}>Schedule Survey</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.dangerBtn} onPress={handleDelete}>
          <Text style={s.dangerTxt}>Delete Lead</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  hero: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingBottom: 4 },
  id: { fontSize: 13, color: '#6B7280', fontWeight: '600' },
  name: { fontSize: 22, fontWeight: '800', color: '#111827', paddingHorizontal: 16, marginBottom: 8 },
  priorityPill: { alignSelf: 'flex-start', marginHorizontal: 16, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, marginBottom: 16 },
  priorityTxt: { fontSize: 11, fontWeight: '700' },
  card: { backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 12, padding: 16, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  row: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#F9FAFB' },
  label: { width: 110, fontSize: 13, color: '#9CA3AF', fontWeight: '500' },
  val: { flex: 1, fontSize: 13, color: '#111827' },
  actions: { padding: 16, gap: 10 },
  primaryBtn: { backgroundColor: '#1E40AF', borderRadius: 12, padding: 14, alignItems: 'center' },
  primaryTxt: { color: '#fff', fontWeight: '700' },
  secondaryBtn: { backgroundColor: '#F0FDF4', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#86EFAC' },
  secondaryTxt: { color: '#166534', fontWeight: '700' },
  dangerBtn: { backgroundColor: '#FEF2F2', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#FECACA' },
  dangerTxt: { color: '#B91C1C', fontWeight: '700' },
});

export default LeadDetailScreen;