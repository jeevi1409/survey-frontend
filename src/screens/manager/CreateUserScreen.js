import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert,
} from 'react-native';
import { createUser } from '../../api/auth.api';
import LoadingOverlay from '../../components/LoadingOverlay';

const Field = ({ label, ...props }) => (
  <View style={{ marginBottom: 14 }}>
    <Text style={s.label}>{label}</Text>
    <TextInput style={s.input} {...props} />
  </View>
);

const ROLES = ['surveyor', 'site_engineer', 'manager', 'stakeholder'];

const CreateUserScreen = ({ navigation }) => {
  const [form, setForm] = useState({
    name: '', email: '', mobile: '', password: '',
    role: 'surveyor', employeeId: '',
  });
  const [loading, setLoading] = useState(false);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const handleCreate = async () => {
    if (!form.name || !form.mobile || !form.password || !form.role) {
      Alert.alert('Required', 'Name, mobile, password and role are required.');
      return;
    }
    setLoading(true);
    try {
      await createUser(form);
      Alert.alert('Success', 'User created successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={s.screen} keyboardShouldPersistTaps="handled">
      {loading && <LoadingOverlay />}
      <View style={s.form}>
        <Field label="Full Name *" value={form.name} onChangeText={set('name')} placeholder="Employee full name" />
        <Field label="Mobile Number *" value={form.mobile} onChangeText={set('mobile')}
          placeholder="10-digit mobile" keyboardType="phone-pad" maxLength={10} />
        <Field label="Email" value={form.email} onChangeText={set('email')}
          placeholder="email@company.com" keyboardType="email-address" autoCapitalize="none" />
        <Field label="Password *" value={form.password} onChangeText={set('password')}
          placeholder="Min 6 characters" secureTextEntry />
        <Field label="Employee ID" value={form.employeeId} onChangeText={set('employeeId')}
          placeholder="e.g. EMP-010" autoCapitalize="characters" />

        <Text style={s.label}>Role *</Text>
        <View style={s.roleRow}>
          {ROLES.map((r) => (
            <TouchableOpacity
              key={r}
              style={[s.roleChip, form.role === r && s.roleActive]}
              onPress={() => set('role')(r)}
            >
              <Text style={[s.roleTxt, form.role === r && s.roleActiveTxt]}>
                {r.replace('_', ' ')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={s.btn} onPress={handleCreate} disabled={loading}>
          <Text style={s.btnTxt}>Create User</Text>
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
  roleRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  roleChip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 8, backgroundColor: '#F3F4F6' },
  roleActive: { backgroundColor: '#1E40AF' },
  roleTxt: { fontSize: 13, color: '#6B7280', textTransform: 'capitalize' },
  roleActiveTxt: { color: '#fff', fontWeight: '700' },
  btn: { backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 8 },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

export default CreateUserScreen;