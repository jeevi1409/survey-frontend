import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { getUsers } from '../../api/auth.api';
import EmptyState from '../../components/EmptyState';

const MapEngineerScreen = ({ navigation }) => {
  const [engineers, setEngineers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      const res = await getUsers({ role: 'site_engineer', isActive: true });
      setEngineers(res.data.data);
    } catch (_) {}
  };

  useEffect(() => { load(); }, []);
  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  return (
    <View style={s.screen}>
      <FlatList
        data={engineers}
        keyExtractor={(i) => i._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={<EmptyState message="No site engineers found" icon="👷" />}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={s.card}
            onPress={() => navigation.navigate('SwapEngineer')}
          >
            <View style={s.avatar}>
              <Text style={s.avatarTxt}>{item.name[0]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.sub}>{item.employeeId} · {item.mobile}</Text>
              <View style={[s.badge, { backgroundColor: item.isActive ? '#DCFCE7' : '#FEE2E2' }]}>
                <Text style={[s.badgeTxt, { color: item.isActive ? '#166534' : '#B91C1C' }]}>
                  {item.isActive ? 'Active' : 'Inactive'}
                </Text>
              </View>
            </View>
            <Text style={s.arrow}>›</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 8, gap: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#D97706', justifyContent: 'center', alignItems: 'center' },
  avatarTxt: { color: '#fff', fontWeight: '700', fontSize: 18 },
  name: { fontSize: 15, fontWeight: '700', color: '#111827' },
  sub: { fontSize: 12, color: '#9CA3AF', marginBottom: 4 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  badgeTxt: { fontSize: 11, fontWeight: '700' },
  arrow: { fontSize: 22, color: '#9CA3AF' },
});

export default MapEngineerScreen;