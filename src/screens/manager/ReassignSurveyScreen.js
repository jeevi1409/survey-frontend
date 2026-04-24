import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import { getUsers } from '../../api/auth.api';
import { reassignSurvey } from '../../api/surveys.api';
import StatusBadge from '../../components/StatusBadge';
import LoadingOverlay from '../../components/LoadingOverlay';

const ReassignSurveyScreen = ({ route, navigation }) => {
  const { survey } = route.params;
  const [surveyors, setSurveyors] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getUsers({ role: 'surveyor', isActive: true }).then((r) => setSurveyors(r.data.data));
  }, []);

  const handleReassign = async () => {
    if (!selected) { Alert.alert('Select a surveyor'); return; }
    setLoading(true);
    try {
      await reassignSurvey(survey._id, selected._id);
      Alert.alert('Reassigned!', `Survey reassigned to ${selected.name}`, [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={s.screen}>
      {loading && <LoadingOverlay />}
      <View style={s.info}>
        <Text style={s.surveyId}>{survey.surveyId}</Text>
        <Text style={s.customer}>{survey.lead?.customerName}</Text>
        <StatusBadge status={survey.status} />
        <Text style={s.current}>Current: {survey.assignedSurveyor?.name}</Text>
      </View>
      <Text style={s.pickLabel}>Select New Surveyor</Text>
      <FlatList
        data={surveyors}
        keyExtractor={(i) => i._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[s.card, selected?._id === item._id && s.selected]}
            onPress={() => setSelected(item)}
          >
            <Text style={s.name}>{item.name}</Text>
            <Text style={s.sub}>{item.mobile}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ padding: 12 }}
      />
      <TouchableOpacity style={s.btn} onPress={handleReassign}>
        <Text style={s.btnTxt}>Reassign Survey</Text>
      </TouchableOpacity>
    </View>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  info: { backgroundColor: '#fff', padding: 16, borderBottomWidth: 1, borderColor: '#F3F4F6', gap: 4 },
  surveyId: { fontSize: 12, color: '#9CA3AF', fontWeight: '600' },
  customer: { fontSize: 18, fontWeight: '700', color: '#111827' },
  current: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  pickLabel: { fontSize: 14, fontWeight: '700', color: '#374151', padding: 12 },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 8, borderWidth: 2, borderColor: 'transparent' },
  selected: { borderColor: '#1E40AF', backgroundColor: '#EFF6FF' },
  name: { fontSize: 15, fontWeight: '600', color: '#111827' },
  sub: { fontSize: 12, color: '#9CA3AF' },
  btn: { margin: 16, backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center' },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

export default ReassignSurveyScreen;