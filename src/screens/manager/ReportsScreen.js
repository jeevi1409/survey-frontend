import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator,
} from 'react-native';
import { downloadReport } from '../../api/reports.api';

const REPORTS = [
  { key: 'surveyStatus', label: 'Survey Status Report', icon: '📊', desc: 'All surveys with full details' },
  { key: 'surveyorPerformance', label: 'Surveyor Performance', icon: '👤', desc: 'Per-surveyor completion stats' },
  { key: 'disputes', label: 'Disputes Report', icon: '⚠️', desc: 'All flagged dispute cases' },
  { key: 'outOfScope', label: 'Out of Scope Report', icon: '🚫', desc: 'Out of scope survey cases' },
  { key: 'attendance', label: 'Attendance Report', icon: '✅', desc: 'Worker attendance records' },
  { key: 'engineerActivity', label: 'Engineer Activity', icon: '👷', desc: 'Site engineer attendance summary' },
];

const ReportsScreen = () => {
  const [downloading, setDownloading] = useState({});

  const handleDownload = async (key, format) => {
    setDownloading((prev) => ({ ...prev, [`${key}_${format}`]: true }));
    try {
      await downloadReport(key, format);
    } catch (err) {
      Alert.alert('Download Failed', err.message);
    } finally {
      setDownloading((prev) => ({ ...prev, [`${key}_${format}`]: false }));
    }
  };

  return (
    <ScrollView style={s.screen} contentContainerStyle={{ padding: 16 }}>
      <Text style={s.heading}>Download Reports</Text>
      <Text style={s.sub}>Select a report type and format to export</Text>

      {REPORTS.map((r) => (
        <View key={r.key} style={s.card}>
          <View style={s.cardHeader}>
            <Text style={s.cardIcon}>{r.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.cardTitle}>{r.label}</Text>
              <Text style={s.cardDesc}>{r.desc}</Text>
            </View>
          </View>
          <View style={s.btnRow}>
            {['excel', 'pdf'].map((fmt) => {
              const key = `${r.key}_${fmt}`;
              const isLoading = downloading[key];
              return (
                <TouchableOpacity
                  key={fmt}
                  style={[s.dlBtn, fmt === 'pdf' && s.dlBtnPDF]}
                  onPress={() => handleDownload(r.key, fmt)}
                  disabled={isLoading}
                >
                  {isLoading
                    ? <ActivityIndicator size="small" color="#fff" />
                    : <Text style={s.dlBtnTxt}>{fmt === 'excel' ? '📥 Excel' : '📄 PDF'}</Text>
                  }
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ))}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  heading: { fontSize: 20, fontWeight: '800', color: '#111827', marginBottom: 4 },
  sub: { fontSize: 13, color: '#9CA3AF', marginBottom: 20 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  cardIcon: { fontSize: 28 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#111827' },
  cardDesc: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  btnRow: { flexDirection: 'row', gap: 10 },
  dlBtn: { flex: 1, backgroundColor: '#1E40AF', borderRadius: 10, padding: 11, alignItems: 'center' },
  dlBtnPDF: { backgroundColor: '#DC2626' },
  dlBtnTxt: { color: '#fff', fontWeight: '700', fontSize: 13 },
});

export default ReportsScreen;