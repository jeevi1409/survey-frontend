import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, FlatList } from 'react-native';
import { scheduleSurvey } from '../../api/surveys.api';
import { getUsers } from '../../api/auth.api';
import LoadingOverlay from '../../components/LoadingOverlay';

const ScheduleSurveyScreen = ({ route, navigation }) => {
  const { leadId } = route.params || {};
  const [surveyors, setSurveyors] = useState([]);
  const [selectedSurveyor, setSelectedSurveyor] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getUsers({ role: 'surveyor', isActive: true }).then((r) => setSurveyors(r.data.data));
  }, []);

  const handleSchedule = async () => {
    if (!leadId || !selectedSurveyor || !date) {
      Alert.alert('Required', 'Please select surveyor and date.'); return;
    }
    setLoading(true);
    try {
      await scheduleSurvey({ leadId, surveyorId: selectedSurveyor._id, scheduledDate: date, scheduledTime: time });
      Alert.alert('Scheduled!', 'Survey has been scheduled and surveyor notified.', [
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
        <Text style={s.label}>Scheduled Date *  (YYYY-MM-DD)</Text>
        <TextInput style={s.input} placeholder="2026-05-15" value={date} onChangeText={setDate} />

        <Text style={s.label}>Scheduled Time (optional)</Text>
        <TextInput style={s.input} placeholder="10:00 AM" value={time} onChangeText={setTime} />

        <Text style={s.label}>Select Surveyor *</Text>
        {surveyors.map((sv) => (
          <TouchableOpacity
            key={sv._id}
            style={[s.surveyorCard, selectedSurveyor?._id === sv._id && s.selected]}
            onPress={() => setSelectedSurveyor(sv)}
          >
            <Text style={s.svName}>{sv.name}</Text>
            <Text style={s.svSub}>{sv.mobile} · {sv.employeeId}</Text>
            {selectedSurveyor?._id === sv._id && <Text style={s.check}>✓ Selected</Text>}
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={s.btn} onPress={handleSchedule} disabled={loading}>
          <Text style={s.btnTxt}>Schedule Survey</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  form: { padding: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6, marginTop: 14 },
  input: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 12, fontSize: 14, backgroundColor: '#fff', marginBottom: 4 },
  surveyorCard: { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 8, borderWidth: 2, borderColor: 'transparent' },
  selected: { borderColor: '#1E40AF', backgroundColor: '#EFF6FF' },
  svName: { fontSize: 15, fontWeight: '600', color: '#111827' },
  svSub: { fontSize: 12, color: '#9CA3AF' },
  check: { fontSize: 12, color: '#1E40AF', fontWeight: '600', marginTop: 4 },
  btn: { backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 20 },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

export default ScheduleSurveyScreen;