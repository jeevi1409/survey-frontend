import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity } from 'react-native';
import { getStakeholderDashboard } from '../../api/dashboard.api';
import StatCard from '../../components/StatCard';
import { useAuth } from '../../context/AuthContext';

const StakeholderDashboard = () => {
  const { user, logout } = useAuth();
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await getStakeholderDashboard();
      setData(res.data.data);
    } catch (_) {}
  }, []);

  useEffect(() => { load(); }, [load]);
  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  return (
    <ScrollView style={s.screen} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <View style={s.hero}>
        <Text style={s.welcome}>Overview 📊</Text>
        <TouchableOpacity onPress={logout}><Text style={s.logout}>Logout</Text></TouchableOpacity>
      </View>

      {data && (
        <>
          <Text style={s.sectionTitle}>Key Metrics</Text>
          <View style={s.row}>
            <StatCard label="Total Leads" value={data.totalLeads} color="#1E40AF" />
            <StatCard label="Total Surveys" value={data.totalSurveys} color="#3B82F6" />
            <StatCard label="Completion" value={data.completionRate} color="#22C55E" />
          </View>
          <View style={s.row}>
            <StatCard label="Completed" value={data.completedSurveys} color="#22C55E" />
            <StatCard label="Disputes" value={data.disputeCount} color="#EF4444" />
            <StatCard label="Out of Scope" value={data.outOfScopeCount} color="#F97316" />
          </View>

          <View style={s.row}>
            <StatCard label="Active Surveyors" value={data.totalSurveyors} color="#8B5CF6" />
          </View>

          {data.monthlyTrend?.length > 0 && (
            <>
              <Text style={s.sectionTitle}>Monthly Trend</Text>
              <View style={s.card}>
                {data.monthlyTrend.map((m, i) => (
                  <View key={i} style={s.trendRow}>
                    <Text style={s.trendMonth}>{m._id}</Text>
                    <Text style={s.trendTotal}>{m.total} surveys</Text>
                    <Text style={s.trendCompleted}>{m.completed} done</Text>
                    {m.disputes > 0 && <Text style={s.trendDispute}>{m.disputes} disputes</Text>}
                  </View>
                ))}
              </View>
            </>
          )}

          {data.regionalDistribution?.length > 0 && (
            <>
              <Text style={s.sectionTitle}>Survey Types</Text>
              <View style={s.card}>
                {data.regionalDistribution.map((r, i) => (
                  <View key={i} style={s.trendRow}>
                    <Text style={{ flex: 1, fontSize: 14, color: '#111827' }}>{r._id}</Text>
                    <Text style={{ fontSize: 14, fontWeight: '700', color: '#1E40AF' }}>{r.count}</Text>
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
  logout: { color: '#EF4444', fontSize: 13, fontWeight: '600' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#374151', paddingHorizontal: 16, marginTop: 16, marginBottom: 4 },
  row: { flexDirection: 'row', paddingHorizontal: 10 },
  card: { backgroundColor: '#fff', borderRadius: 12, marginHorizontal: 16, padding: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2, marginBottom: 8 },
  trendRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#F3F4F6' },
  trendMonth: { width: 70, fontSize: 13, color: '#6B7280', fontWeight: '600' },
  trendTotal: { flex: 1, fontSize: 13, color: '#111827' },
  trendCompleted: { fontSize: 13, color: '#22C55E', fontWeight: '600', marginRight: 8 },
  trendDispute: { fontSize: 12, color: '#EF4444', fontWeight: '600' },
});

export default StakeholderDashboard;