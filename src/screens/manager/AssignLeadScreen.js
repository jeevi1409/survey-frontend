import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getUsers } from '../../api/auth.api';
import { assignLead } from '../../api/leads.api';
import LoadingOverlay from '../../components/LoadingOverlay';

const AssignLeadScreen = ({ route, navigation }) => {
  const { lead } = route.params;
  const [surveyors, setSurveyors] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getUsers({ role: 'surveyor', isActive: true })
      .then((r) => setSurveyors(r.data.data))
      .catch(() => {});
  }, []);

  const handleAssign = async () => {
    if (!selected) { Alert.alert('Select a surveyor first'); return; }
    setLoading(true);
    try {
      await assignLead(lead._id, selected._id);
      Alert.alert('Assigned!', `${lead.customerName} assigned to ${selected.name}`, [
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
      <Text style={s.heading}>Assign: {lead.customerName}</Text>
      <FlatList
        data={surveyors}
        keyExtractor={(i) => i._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[s.card, selected?._id === item._id && s.selected]}
            onPress={() => setSelected(item)}
          >
            <View style={s.avatar}><Text style={s.avatarTxt}>{item.name[0]}</Text></View>
            <View>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.sub}>{item.mobile} · {item.employeeId}</Text>
            </View>
            {selected?._id === item._id && <Text style={s.check}>✓</Text>}
          </TouchableOpacity>
        )}
        contentContainerStyle={{ padding: 12 }}
      />
      <TouchableOpacity style={s.btn} onPress={handleAssign} disabled={!selected || loading}>
        <Text style={s.btnTxt}>Assign to {selected?.name || '...'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  heading: { fontSize: 16, fontWeight: '700', color: '#111827', padding: 16, borderBottomWidth: 1, borderColor: '#F3F4F6' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 8, gap: 12, borderWidth: 2, borderColor: 'transparent' },
  selected: { borderColor: '#1E40AF', backgroundColor: '#EFF6FF' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1E40AF', justifyContent: 'center', alignItems: 'center' },
  avatarTxt: { color: '#fff', fontWeight: '700', fontSize: 18 },
  name: { fontSize: 15, fontWeight: '600', color: '#111827' },
  sub: { fontSize: 12, color: '#9CA3AF' },
  check: { marginLeft: 'auto', fontSize: 20, color: '#1E40AF' },
  btn: { margin: 16, backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center' },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

export default AssignLeadScreen;