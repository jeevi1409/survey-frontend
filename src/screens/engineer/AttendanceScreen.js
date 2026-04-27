import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet, RefreshControl } from 'react-native';
import { getAttendance } from '../../api/attendance.api';
import AttendanceCard from '../../components/AttendanceCard';
import EmptyState from '../../components/EmptyState';

const AttendanceScreen = ({ navigation }) => {
  const [records, setRecords] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const load = useCallback(async () => {
    try {
      const res = await getAttendance({ date: today, limit: 50 });
      setRecords(res.data.data);
    } catch (_) {}
  }, [today]);

  useEffect(() => { load(); }, [load]);
  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  return (
    <View style={s.screen}>
      <View style={s.header}>
        <Text style={s.dateLabel}>Today: {today}</Text>
        <TouchableOpacity style={s.checkInBtn} onPress={() => navigation.navigate('CheckIn')}>
          <Text style={s.checkInTxt}>+ Mark Attendance</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={records}
        keyExtractor={(i) => i._id}
        renderItem={({ item }) => <AttendanceCard record={item} />}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<EmptyState message="No attendance records for today" icon="📋" />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      />
    </View>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderColor: '#F3F4F6' },
  dateLabel: { fontSize: 14, fontWeight: '600', color: '#374151' },
  checkInBtn: { backgroundColor: '#1E40AF', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10 },
  checkInTxt: { color: '#fff', fontWeight: '700', fontSize: 13 },
});

export default AttendanceScreen;