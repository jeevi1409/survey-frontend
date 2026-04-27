import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity } from 'react-native';
import { getSurveyorDashboard } from '../../api/dashboard.api';
import StatCard from '../../components/StatCard';
import { useAuth } from '../../context/AuthContext';

const SurveyorDashboard = () => {
  const { user, logout } = useAuth();
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await getSurveyorDashboard();
      setData(res.data.data);
    } catch (_) {}
  }, []);

  useEffect(() => { load(); }, [load]);
  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  return (
    <ScrollView style={s.screen} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <View style={s.hero}>
        <View>
          <Text style={s.welcome}>Hello, {user?.name?.split(' ')[0]} 👋</Text>
          <Text style={s.empId}>{user?.employeeId}</Text>
        </View>
        <TouchableOpacity onPress={logout}><Text style={s.logout}>Logout</Text></TouchableOpacity>
      </View>

      {data && (
        <>
          <Text style={s.sectionTitle}>My Surveys</Text>
          <View style={s.row}>
            <StatCard label="Total" value={data.total} color="#1E40AF" />
            <StatCard label="Pending" value={data.pending} color="#F59E0B" />
            <StatCard label="In Progress" value={data.inProgress} color="#3B82F6" />
          </View>
          <View style={s.row}>
            <StatCard label="Completed" value={data.completed} color="#22C55E" />
            <StatCard label="Disputes" value={data.dispute} color="#EF4444" />
            <StatCard label="Rate" value={data.completionRate} color="#10B981" />
          </View>

          {data.recentSurveys?.length > 0 && (
            <>
              <Text style={s.sectionTitle}>Recent Surveys</Text>
              <View style={s.card}>
                {data.recentSurveys.map((sv, i) => (
                  <View key={i} style={s.recentRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={s.recentName}>{sv.lead?.customerName || '-'}</Text>
                      <Text style={s.recentAddr} numberOfLines={1}>{sv.lead?.address || '-'}</Text>
                    </View>
                    <View style={[s.statusDot, {
                      backgroundColor:
                        sv.status === 'completed' ? '#22C55E' :
                        sv.status === 'in_progress' ? '#F59E0B' : '#3B82F6'
                    }]} />
                  </View>
                ))}
              </View>
            </>
          )}
        </>
      )}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  hero: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 20 },
  welcome: { fontSize: 20, fontWeight: '700', color: '#111827' },
  empId: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  logout: { color: '#EF4444', fontSize: 13, fontWeight: '600' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#374151', paddingHorizontal: 16, marginTop: 16, marginBottom: 4 },
  row: { flexDirection: 'row', paddingHorizontal: 10 },
  card: { backgroundColor: '#fff', borderRadius: 12, marginHorizontal: 16, padding: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  recentRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#F3F4F6' },
  recentName: { fontSize: 14, fontWeight: '600', color: '#111827' },
  recentAddr: { fontSize: 12, color: '#9CA3AF' },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
});

export default SurveyorDashboard;