import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity } from 'react-native';
import { getManagerDashboard } from '../../api/dashboard.api';
import StatCard from '../../components/StatCard';
import { useAuth } from '../../context/AuthContext';

const ManagerDashboard = () => {
  const { user, logout } = useAuth();
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await getManagerDashboard();
      setData(res.data.data);
    } catch (e) { console.log(e.message); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  return (
    <ScrollView style={styles.screen} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <View style={styles.hero}>
        <Text style={styles.welcome}>Good day, {user?.name?.split(' ')[0]} 👋</Text>
        <TouchableOpacity onPress={logout}><Text style={styles.logoutTxt}>Logout</Text></TouchableOpacity>
      </View>

      {data && (
        <>
          <Text style={styles.sectionTitle}>Leads</Text>
          <View style={styles.row}>
            <StatCard label="Total" value={data.leads.total} color="#1E40AF" />
            <StatCard label="New" value={data.leads.new} color="#3B82F6" />
            <StatCard label="Completed" value={data.leads.completed} color="#22C55E" />
          </View>
          <View style={styles.row}>
            <StatCard label="Assigned" value={data.leads.assigned} color="#8B5CF6" />
            <StatCard label="Disputes" value={data.leads.dispute} color="#EF4444" />
            <StatCard label="Out of Scope" value={data.leads.outOfScope} color="#F97316" />
          </View>

          <Text style={styles.sectionTitle}>Surveys</Text>
          <View style={styles.row}>
            <StatCard label="Total" value={data.surveys.total} color="#1E40AF" />
            <StatCard label="Scheduled" value={data.surveys.scheduled} color="#3B82F6" />
            <StatCard label="In Progress" value={data.surveys.inProgress} color="#F59E0B" />
          </View>
          <View style={styles.row}>
            <StatCard label="Completed" value={data.surveys.completed} color="#22C55E" />
            <StatCard label="Disputes" value={data.surveys.dispute} color="#EF4444" />
            <StatCard label="Completion %" value={data.surveys.completionRate} color="#10B981" />
          </View>

          <Text style={styles.sectionTitle}>Workforce</Text>
          <View style={styles.row}>
            <StatCard label="Total Surveyors" value={data.workforce.totalSurveyors} color="#1E40AF" />
            <StatCard label="Active" value={data.workforce.activeSurveyors} color="#22C55E" />
            <StatCard label="Site Engineers" value={data.workforce.totalEngineers} color="#8B5CF6" />
          </View>

          {data.surveyorProductivity?.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Top Surveyors</Text>
              <View style={styles.card}>
                {data.surveyorProductivity.slice(0, 5).map((s, i) => (
                  <View key={i} style={styles.prodRow}>
                    <Text style={styles.rank}>#{i + 1}</Text>
                    <Text style={styles.prodName}>{s.name}</Text>
                    <Text style={styles.prodCount}>{s.completedCount} completed</Text>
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

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  hero: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 20, paddingBottom: 8 },
  welcome: { fontSize: 20, fontWeight: '700', color: '#111827' },
  logoutTxt: { color: '#EF4444', fontSize: 13, fontWeight: '600' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#374151', paddingHorizontal: 16, marginTop: 16, marginBottom: 4 },
  row: { flexDirection: 'row', paddingHorizontal: 10 },
  card: { backgroundColor: '#fff', borderRadius: 12, marginHorizontal: 16, padding: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  prodRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#F3F4F6' },
  rank: { width: 28, fontSize: 13, fontWeight: '700', color: '#9CA3AF' },
  prodName: { flex: 1, fontSize: 14, color: '#111827' },
  prodCount: { fontSize: 13, color: '#22C55E', fontWeight: '600' },
});

export default ManagerDashboard;