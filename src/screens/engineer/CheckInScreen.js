import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert,
} from 'react-native';
import { checkIn, checkOut } from '../../api/attendance.api';
import { getAttendance } from '../../api/attendance.api';
import { getLocation } from '../../utils/location';
import { formatTime } from '../../utils/formatters';
import LoadingOverlay from '../../components/LoadingOverlay';

const CheckInScreen = ({ navigation }) => {
  const [workerName, setWorkerName] = useState('');
  const [workerId, setWorkerId] = useState('');
  const [siteLocation, setSiteLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkedIn, setCheckedIn] = useState(null); // the record after check-in

  const handleCheckIn = async () => {
    if (!workerName || !workerId) {
      Alert.alert('Required', 'Worker name and ID are required.');
      return;
    }
    setLoading(true);
    try {
      const coords = await getLocation();
      const res = await checkIn({
        workerName,
        workerId,
        siteLocation,
        ...(coords || {}),
      });
      setCheckedIn(res.data.data);
      Alert.alert('✅ Checked In', `${workerName} checked in at ${formatTime(res.data.data.checkInTime)}`);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    if (!checkedIn) return;
    setLoading(true);
    try {
      const coords = await getLocation();
      await checkOut(checkedIn._id, coords || {});
      Alert.alert('✅ Checked Out', `${workerName} checked out successfully.`, [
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
        <Text style={s.heading}>Mark Worker Attendance</Text>

        <Text style={s.label}>Worker Name *</Text>
        <TextInput style={s.input} placeholder="Full name" value={workerName}
          onChangeText={setWorkerName} editable={!checkedIn} />

        <Text style={s.label}>Worker ID *</Text>
        <TextInput style={s.input} placeholder="e.g. WRK-001" value={workerId}
          onChangeText={setWorkerId} editable={!checkedIn} autoCapitalize="characters" />

        <Text style={s.label}>Site Location</Text>
        <TextInput style={s.input} placeholder="Site name / address" value={siteLocation}
          onChangeText={setSiteLocation} editable={!checkedIn} />

        {!checkedIn ? (
          <TouchableOpacity style={s.btnIn} onPress={handleCheckIn} disabled={loading}>
            <Text style={s.btnTxt}>✅ Check In</Text>
          </TouchableOpacity>
        ) : (
          <>
            <View style={s.infoBox}>
              <Text style={s.infoTxt}>✅ {workerName} is checked in</Text>
              <Text style={s.infoSub}>Time: {formatTime(checkedIn.checkInTime)}</Text>
            </View>
            <TouchableOpacity style={s.btnOut} onPress={handleCheckOut} disabled={loading}>
              <Text style={s.btnTxt}>🚪 Check Out</Text>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Text style={s.backTxt}>← Back to Attendance</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  form: { padding: 16 },
  heading: { fontSize: 18, fontWeight: '800', color: '#111827', marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6, marginTop: 12 },
  input: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 12, fontSize: 14, backgroundColor: '#fff' },
  btnIn: { backgroundColor: '#22C55E', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 24 },
  btnOut: { backgroundColor: '#EF4444', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 12 },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
  infoBox: { backgroundColor: '#F0FDF4', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#86EFAC', marginTop: 16 },
  infoTxt: { fontSize: 15, fontWeight: '700', color: '#166534' },
  infoSub: { fontSize: 13, color: '#166534', marginTop: 4 },
  backBtn: { alignItems: 'center', padding: 16, marginTop: 8 },
  backTxt: { color: '#1E40AF', fontWeight: '600', fontSize: 14 },
});

export default CheckInScreen;