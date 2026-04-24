import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { getUsers, updateUser } from '../../api/auth.api';
import EmptyState from '../../components/EmptyState';

const ROLES = ['', 'manager', 'surveyor', 'site_engineer', 'stakeholder'];

const UserListScreen = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [role, setRole] = useState('');

  const load = async () => {
    try {
      const res = await getUsers({ role: role || undefined });
      setUsers(res.data.data);
    } catch (_) {}
  };

  useEffect(() => { load(); }, [role]);

  const toggleActive = async (user) => {
    await updateUser(user._id, { isActive: !user.isActive });
    load();
  };

  const roleColor = { manager: '#1E40AF', surveyor: '#7C3AED', site_engineer: '#D97706', stakeholder: '#059669' };

  return (
    <View style={s.screen}>
      <View style={s.filters}>
        {ROLES.map((r) => (
          <TouchableOpacity key={r} style={[s.chip, role === r && s.active]} onPress={() => setRole(r)}>
            <Text style={[s.chipTxt, role === r && s.activeTxt]}>{r || 'All'}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={users}
        keyExtractor={(i) => i._id}
        renderItem={({ item }) => (
          <View style={s.card}>
            <View style={[s.dot, { backgroundColor: roleColor[item.role] || '#6B7280' }]} />
            <View style={{ flex: 1 }}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.sub}>{item.email || item.mobile} · {item.employeeId}</Text>
              <Text style={[s.roleTag, { color: roleColor[item.role] || '#6B7280' }]}>{item.role.replace('_', ' ')}</Text>
            </View>
            <TouchableOpacity style={[s.statusBtn, item.isActive ? s.active2 : s.inactive]} onPress={() => toggleActive(item)}>
              <Text style={s.statusTxt}>{item.isActive ? 'Active' : 'Inactive'}</Text>
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<EmptyState />}
      />

      <TouchableOpacity style={s.fab} onPress={() => navigation.navigate('CreateUser')}>
        <Text style={s.fabTxt}>+ Add User</Text>
      </TouchableOpacity>
    </View>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  filters: { flexDirection: 'row', padding: 12, gap: 6, flexWrap: 'wrap' },
  chip: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, backgroundColor: '#F3F4F6' },
  active: { backgroundColor: '#1E40AF' },
  chipTxt: { fontSize: 11, color: '#6B7280', textTransform: 'capitalize' },
  activeTxt: { color: '#fff', fontWeight: '600' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 8, gap: 10 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  name: { fontSize: 15, fontWeight: '600', color: '#111827' },
  sub: { fontSize: 12, color: '#9CA3AF' },
  roleTag: { fontSize: 11, fontWeight: '600', marginTop: 2, textTransform: 'capitalize' },
  statusBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  active2: { backgroundColor: '#DCFCE7' },
  inactive: { backgroundColor: '#FEE2E2' },
  statusTxt: { fontSize: 11, fontWeight: '700', color: '#374151' },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#1E40AF', borderRadius: 12, paddingHorizontal: 20, paddingVertical: 14, shadowColor: '#1E40AF', shadowOpacity: 0.4, shadowRadius: 8, elevation: 6 },
  fabTxt: { color: '#fff', fontWeight: '700', fontSize: 15 },
});

export default UserListScreen;