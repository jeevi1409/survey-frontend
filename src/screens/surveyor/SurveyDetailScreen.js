import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';
import { getSurvey, startSurvey } from '../../api/surveys.api';
import StatusBadge from '../../components/StatusBadge';
import { formatDate, formatDateTime } from '../../utils/formatters';
import { getLocation } from '../../utils/location';
import LoadingOverlay from '../../components/LoadingOverlay';

const Row = ({ label, value }) => (
  <View style={s.row}>
    <Text style={s.label}>{label}</Text>
    <Text style={s.val}>{value || '-'}</Text>
  </View>
);

const SurveyDetailScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [survey, setSurvey] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getSurvey(id).then((r) => setSurvey(r.data.data)).catch(() => {});
  }, [id]);

  const handleStart = async () => {
    setLoading(true);
    try {
      const coords = await getLocation();
      await startSurvey(id, coords || {});
      Alert.alert('Survey Started', 'Survey is now in progress.');
      getSurvey(id).then((r) => setSurvey(r.data.data));
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const openMap = () => {
    const loc = survey?.lead?.location;
    if (loc?.latitude && loc?.longitude) {
      Linking.openURL(`https://maps.google.com/?q=${loc.latitude},${loc.longitude}`);
    } else if (survey?.lead?.address) {
      Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(survey.lead.address)}`);
    }
  };

  if (!survey) return null;

  const canStart = survey.status === 'scheduled';
  const canSubmit = survey.status === 'in_progress';

  return (
    <ScrollView style={s.screen}>
      {loading && <LoadingOverlay />}

      <View style={s.hero}>
        <Text style={s.surveyId}>{survey.surveyId}</Text>
        <StatusBadge status={survey.status} />
      </View>

      <View style={s.card}>
        <Text style={s.sectionTitle}>Customer Details</Text>
        <Row label="Name" value={survey.lead?.customerName} />
        <Row label="Contact" value={survey.lead?.customerContact} />
        <Row label="Address" value={survey.lead?.address} />
        <Row label="Survey Type" value={survey.lead?.surveyType} />
        <Row label="Priority" value={survey.lead?.priority?.toUpperCase()} />
      </View>

      <View style={s.card}>
        <Text style={s.sectionTitle}>Schedule</Text>
        <Row label="Date" value={formatDate(survey.scheduledDate)} />
        <Row label="Time" value={survey.scheduledTime} />
        <Row label="Started At" value={survey.startedAt ? formatDateTime(survey.startedAt) : null} />
        <Row label="Completed At" value={survey.completedAt ? formatDateTime(survey.completedAt) : null} />
      </View>

      <View style={s.actions}>
        <TouchableOpacity style={s.mapBtn} onPress={openMap}>
          <Text style={s.mapBtnTxt}>📍 Open in Maps</Text>
        </TouchableOpacity>

        {canStart && (
          <TouchableOpacity style={s.startBtn} onPress={handleStart} disabled={loading}>
            <Text style={s.startBtnTxt}>▶ Start Survey</Text>
          </TouchableOpacity>
        )}

        {canSubmit && (
          <TouchableOpacity
            style={s.submitBtn}
            onPress={() => navigation.navigate('SubmitSurvey', { id: survey._id, survey })}
          >
            <Text style={s.submitBtnTxt}>✔ Submit Survey</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  hero: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  surveyId: { fontSize: 13, color: '#6B7280', fontWeight: '600' },
  card: { backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 12, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#374151', marginBottom: 8 },
  row: { flexDirection: 'row', paddingVertical: 6, borderBottomWidth: 1, borderColor: '#F9FAFB' },
  label: { width: 100, fontSize: 13, color: '#9CA3AF', fontWeight: '500' },
  val: { flex: 1, fontSize: 13, color: '#111827' },
  actions: { padding: 16, gap: 10 },
  mapBtn: { backgroundColor: '#F3F4F6', borderRadius: 12, padding: 14, alignItems: 'center' },
  mapBtnTxt: { color: '#374151', fontWeight: '600', fontSize: 15 },
  startBtn: { backgroundColor: '#7C3AED', borderRadius: 12, padding: 14, alignItems: 'center' },
  startBtnTxt: { color: '#fff', fontWeight: '700', fontSize: 15 },
  submitBtn: { backgroundColor: '#1E40AF', borderRadius: 12, padding: 14, alignItems: 'center' },
  submitBtnTxt: { color: '#fff', fontWeight: '700', fontSize: 15 },
});

export default SurveyDetailScreen;