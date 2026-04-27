import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert, TextInput,
} from 'react-native';
import { getUsers } from '../../api/auth.api';
import { swapEngineer } from '../../api/attendance.api';
import LoadingOverlay from '../../components/LoadingOverlay';

const SwapEngineerScreen = ({ navigation }) => {
  const [engineers, setEngineers] = useState([]);
  const [current, setCurrent] = useState(null);
  const [replacement, setReplacement] = useState(null);
  const [siteLocation, setSiteLocation] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getUsers({ role: 'site_engineer', isActive: true })
      .then((r) => setEngineers(r.data.data))
      .catch(() => {});
  }, []);

  const handleSwap = async () => {
    if (!replacement) {
      Alert.alert('Select replacement engineer');
      return;
    }
    setLoading(true);
    try {
      await swapEngineer({
        currentEngineerId: current?._id,
        newEngineerId: replacement._id,
        siteLocation,
        reason,
      });
      Alert.alert('Done', `${replacement.name} has been notified and assigned.`, [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const EngineerCard = ({ item, selected, onPress, label }) => (
    <TouchableOpacity style={[s.card, selected && s.selected]} onPress={onPress}>
      <View style={s.avatar}><Text style={s.avatarTxt}>{item.name[0]}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={s.name}>{item.name}</Text>
        <Text style={s.sub}>{item.employeeId} · {item.mobile}</Text>
      </View>
      {selected && <Text style={s.check}>✓ {label}</Text>}
    </TouchableOpacity>
  );

  return (
    <View style={s.screen}>
      {loading && <LoadingOverlay />}

      <View style={s.section}>
        <Text style={s.sectionTitle}>Site Details (Optional)</Text>
        <TextInput
          style={s.input}
          placeholder="Site location"
          value={siteLocation}
          onChangeText={setSiteLocation}
        />
        <TextInput
          style={s.input}
          placeholder="Reason for swap"
          value={reason}
          onChangeText={setReason}
        />
      </View>

      <Text style={s.sectionTitle2}>Select Current Engineer (Optional)</Text>
      <FlatList
        data={engineers}
        keyExtractor={(i) => i._id + 'c'}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 8, gap: 8 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[s.miniCard, current?._id === item._id && s.selected]}
            onPress={() => setCurrent(current?._id === item._id ? null : item)}
          >
            <Text style={s.miniName}>{item.name}</Text>
            <Text style={s.miniSub}>{item.employeeId}</Text>
          </TouchableOpacity>
        )}
      />

      <Text style={s.sectionTitle2}>Select New (Replacement) Engineer *</Text>
      <FlatList
        data={engineers.filter((e) => e._id !== current?._id)}
        keyExtractor={(i) => i._id + 'r'}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => (
          <EngineerCard
            item={item}
            selected={replacement?._id === item._id}
            onPress={() => setReplacement(replacement?._id === item._id ? null : item)}
            label="Selected"
          />
        )}
      />

      <TouchableOpacity
        style={[s.btn, !replacement && s.btnDisabled]}
        onPress={handleSwap}
        disabled={!replacement || loading}
      >
        <Text style={s.btnTxt}>
          Assign {replacement ? replacement.name : '...'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  section: { padding: 16, paddingBottom: 0 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#374151', marginBottom: 8 },
  sectionTitle2: { fontSize: 13, fontWeight: '700', color: '#374151', paddingHorizontal: 12, paddingTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 11, fontSize: 14, backgroundColor: '#fff', marginBottom: 8 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 8, borderWidth: 2, borderColor: 'transparent', gap: 10 },
  selected: { borderColor: '#1E40AF', backgroundColor: '#EFF6FF' },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#1E40AF', justifyContent: 'center', alignItems: 'center' },
  avatarTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
  name: { fontSize: 15, fontWeight: '600', color: '#111827' },
  sub: { fontSize: 12, color: '#9CA3AF' },
  check: { fontSize: 11, color: '#1E40AF', fontWeight: '700' },
  miniCard: { backgroundColor: '#fff', borderRadius: 10, padding: 10, borderWidth: 2, borderColor: 'transparent', minWidth: 110, alignItems: 'center' },
  miniName: { fontSize: 13, fontWeight: '600', color: '#111827', textAlign: 'center' },
  miniSub: { fontSize: 11, color: '#9CA3AF' },
  btn: { margin: 16, backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#93C5FD' },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

export default SwapEngineerScreen;