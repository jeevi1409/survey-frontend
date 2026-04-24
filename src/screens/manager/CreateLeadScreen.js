import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { createLead } from '../../api/leads.api';
import LoadingOverlay from '../../components/LoadingOverlay';

const Field = ({ label, ...props }) => (
  <View style={{ marginBottom: 14 }}>
    <Text style={s.label}>{label}</Text>
    <TextInput style={s.input} {...props} />
  </View>
);

const CreateLeadScreen = ({ navigation }) => {
  const [form, setForm] = useState({ customerName: '', customerContact: '', customerEmail: '', address: '', surveyType: '', priority: 'medium', notes: '' });
  const [loading, setLoading] = useState(false);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const handleCreate = async () => {
    if (!form.customerName || !form.customerContact || !form.address) {
      Alert.alert('Required', 'Customer name, contact, and address are required.');
      return;
    }
    setLoading(true);
    try {
      await createLead(form);
      Alert.alert('Success', 'Lead created!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const PRIORITIES = ['low', 'medium', 'high', 'urgent'];

  return (
    <ScrollView style={s.screen} keyboardShouldPersistTaps="handled">
      {loading && <LoadingOverlay />}
      <View style={s.form}>
        <Field label="Customer Name *" value={form.customerName} onChangeText={set('customerName')} placeholder="Full name" />
        <Field label="Contact Number *" value={form.customerContact} onChangeText={set('customerContact')} placeholder="Mobile number" keyboardType="phone-pad" />
        <Field label="Email" value={form.customerEmail} onChangeText={set('customerEmail')} placeholder="email@example.com" keyboardType="email-address" autoCapitalize="none" />
        <Field label="Address *" value={form.address} onChangeText={set('address')} placeholder="Full site address" multiline numberOfLines={2} />
        <Field label="Survey Type" value={form.surveyType} onChangeText={set('surveyType')} placeholder="e.g. Structural, Electrical" />

        <Text style={s.label}>Priority</Text>
        <View style={s.priorityRow}>
          {PRIORITIES.map((p) => (
            <TouchableOpacity key={p} style={[s.priChip, form.priority === p && s.priActive]} onPress={() => set('priority')(p)}>
              <Text style={[s.priTxt, form.priority === p && s.priActiveTxt]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Field label="Notes" value={form.notes} onChangeText={set('notes')} placeholder="Additional notes..." multiline numberOfLines={3} style={{ height: 72 }} />

        <TouchableOpacity style={s.btn} onPress={handleCreate} disabled={loading}>
          <Text style={s.btnTxt}>Create Lead</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  form: { padding: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 12, fontSize: 14, backgroundColor: '#fff' },
  priorityRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  priChip: { flex: 1, paddingVertical: 8, borderRadius: 8, backgroundColor: '#F3F4F6', alignItems: 'center' },
  priActive: { backgroundColor: '#1E40AF' },
  priTxt: { fontSize: 12, color: '#6B7280', textTransform: 'capitalize' },
  priActiveTxt: { color: '#fff', fontWeight: '700' },
  btn: { backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 8 },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

export default CreateLeadScreen;