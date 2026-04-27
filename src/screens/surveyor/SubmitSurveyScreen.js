import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, Alert, Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { submitSurvey } from '../../api/surveys.api';
import { getLocation } from '../../utils/location';
import LoadingOverlay from '../../components/LoadingOverlay';

const DISPOSITIONS = [
  { key: 'work_completed', label: 'Work Completed', color: '#22C55E', icon: '✅' },
  { key: 'work_not_completed', label: 'Not Completed', color: '#F59E0B', icon: '⏸' },
  { key: 'dispute', label: 'Dispute', color: '#EF4444', icon: '⚠️' },
  { key: 'out_of_scope', label: 'Out of Scope', color: '#8B5CF6', icon: '🚫' },
];

const DISPUTE_REASONS = ['access_denied', 'ownership_issue', 'site_mismatch', 'customer_unavailable', 'other'];

const SubmitSurveyScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [disposition, setDisposition] = useState('');
  const [notes, setNotes] = useState('');
  const [disputeReason, setDisputeReason] = useState('');
  const [disputeDetails, setDisputeDetails] = useState('');
  const [outOfScopeDetails, setOutOfScopeDetails] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const pickImages = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Permission needed'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.7,
    });
    if (!result.canceled) {
      setImages((prev) => [...prev, ...result.assets.map((a) => a.uri)].slice(0, 10));
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Camera permission needed'); return; }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!result.canceled) {
      setImages((prev) => [...prev, result.assets[0].uri].slice(0, 10));
    }
  };

  const handleSubmit = async () => {
    if (!disposition) { Alert.alert('Select a disposition'); return; }
    if (disposition === 'dispute' && !disputeReason) { Alert.alert('Select dispute reason'); return; }
    setLoading(true);
    try {
      const coords = await getLocation();
      await submitSurvey(
        id,
        {
          disposition,
          dispositionNotes: notes,
          disputeReason: disposition === 'dispute' ? disputeReason : undefined,
          disputeDetails: disposition === 'dispute' ? disputeDetails : undefined,
          outOfScopeDetails: disposition === 'out_of_scope' ? outOfScopeDetails : undefined,
          ...(coords || {}),
        },
        images
      );
      Alert.alert('Submitted!', 'Survey submitted successfully.', [
        { text: 'OK', onPress: () => navigation.navigate('MySurveys') },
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

        <Text style={s.sectionLabel}>Disposition *</Text>
        <View style={s.dispRow}>
          {DISPOSITIONS.map((d) => (
            <TouchableOpacity
              key={d.key}
              style={[s.dispChip, disposition === d.key && { backgroundColor: d.color }]}
              onPress={() => setDisposition(d.key)}
            >
              <Text style={s.dispIcon}>{d.icon}</Text>
              <Text style={[s.dispTxt, disposition === d.key && { color: '#fff', fontWeight: '700' }]}>
                {d.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {disposition === 'dispute' && (
          <>
            <Text style={s.sectionLabel}>Dispute Reason *</Text>
            <View style={s.reasonRow}>
              {DISPUTE_REASONS.map((r) => (
                <TouchableOpacity
                  key={r}
                  style={[s.reasonChip, disputeReason === r && s.reasonActive]}
                  onPress={() => setDisputeReason(r)}
                >
                  <Text style={[s.reasonTxt, disputeReason === r && s.reasonActiveTxt]}>
                    {r.replace(/_/g, ' ')}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={s.sectionLabel}>Dispute Details</Text>
            <TextInput style={s.textArea} placeholder="Describe the dispute..." value={disputeDetails}
              onChangeText={setDisputeDetails} multiline numberOfLines={3} />
          </>
        )}

        {disposition === 'out_of_scope' && (
          <>
            <Text style={s.sectionLabel}>Out of Scope Details</Text>
            <TextInput style={s.textArea} placeholder="Describe what is out of scope..." value={outOfScopeDetails}
              onChangeText={setOutOfScopeDetails} multiline numberOfLines={3} />
          </>
        )}

        <Text style={s.sectionLabel}>Notes</Text>
        <TextInput style={s.textArea} placeholder="Additional notes..." value={notes}
          onChangeText={setNotes} multiline numberOfLines={3} />

        <Text style={s.sectionLabel}>Site Images ({images.length}/10)</Text>
        <View style={s.imgBtns}>
          <TouchableOpacity style={s.imgBtn} onPress={takePhoto}>
            <Text style={s.imgBtnTxt}>📷 Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.imgBtn} onPress={pickImages}>
            <Text style={s.imgBtnTxt}>🖼 Gallery</Text>
          </TouchableOpacity>
        </View>
        <View style={s.imgGrid}>
          {images.map((uri, i) => (
            <View key={i} style={s.imgWrap}>
              <Image source={{ uri }} style={s.img} />
              <TouchableOpacity style={s.imgRemove}
                onPress={() => setImages((prev) => prev.filter((_, idx) => idx !== i))}>
                <Text style={{ color: '#fff', fontSize: 10, fontWeight: '700' }}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[s.btn, !disposition && s.btnDisabled]}
          onPress={handleSubmit}
          disabled={!disposition || loading}
        >
          <Text style={s.btnTxt}>Submit Survey</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  form: { padding: 16 },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: '#374151', marginBottom: 8, marginTop: 14 },
  dispRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
  dispChip: { flexBasis: '47%', borderRadius: 10, padding: 12, backgroundColor: '#F3F4F6', alignItems: 'center' },
  dispIcon: { fontSize: 20, marginBottom: 4 },
  dispTxt: { fontSize: 12, color: '#374151', textAlign: 'center' },
  reasonRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12 },
  reasonChip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8, backgroundColor: '#F3F4F6' },
  reasonActive: { backgroundColor: '#EF4444' },
  reasonTxt: { fontSize: 12, color: '#6B7280', textTransform: 'capitalize' },
  reasonActiveTxt: { color: '#fff', fontWeight: '700' },
  textArea: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 12, fontSize: 14, backgroundColor: '#fff', height: 80, textAlignVertical: 'top' },
  imgBtns: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  imgBtn: { flex: 1, backgroundColor: '#F3F4F6', borderRadius: 10, padding: 12, alignItems: 'center' },
  imgBtnTxt: { fontSize: 14, color: '#374151', fontWeight: '600' },
  imgGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  imgWrap: { width: 80, height: 80, borderRadius: 8, overflow: 'hidden' },
  img: { width: '100%', height: '100%' },
  imgRemove: { position: 'absolute', top: 2, right: 2, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 8, width: 18, height: 18, justifyContent: 'center', alignItems: 'center' },
  btn: { backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 12 },
  btnDisabled: { backgroundColor: '#93C5FD' },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

export default SubmitSurveyScreen;