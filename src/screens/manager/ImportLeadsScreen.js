import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { importLeads } from '../../api/leads.api';
import LoadingOverlay from '../../components/LoadingOverlay';

const ImportLeadsScreen = ({ navigation }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const pickFile = async () => {
    const picked = await DocumentPicker.getDocumentAsync({
      type: ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'],
    });
    if (!picked.canceled && picked.assets?.[0]) setFile(picked.assets[0]);
  };

  const handleImport = async () => {
    if (!file) { Alert.alert('Select a file', 'Please pick an Excel file first.'); return; }
    setLoading(true);
    try {
      const res = await importLeads(file.uri, file.name);
      setResult(res.data);
    } catch (err) {
      Alert.alert('Import Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={s.screen}>
      {loading && <LoadingOverlay />}

      <View style={s.infoBox}>
        <Text style={s.infoTitle}>Excel Import Format</Text>
        <Text style={s.infoTxt}>Required columns: Customer Name, Contact, Address</Text>
        <Text style={s.infoTxt}>Optional: Email, Survey Type, Priority</Text>
      </View>

      <TouchableOpacity style={s.pickBtn} onPress={pickFile}>
        <Text style={s.pickIcon}>📂</Text>
        <Text style={s.pickTxt}>{file ? file.name : 'Select Excel File (.xlsx)'}</Text>
      </TouchableOpacity>

      {result && (
        <View style={s.resultBox}>
          <Text style={s.resultTitle}>✅ Import Complete</Text>
          <Text style={s.resultTxt}>Imported: {result.imported} records</Text>
          {result.skipped > 0 && <Text style={s.resultTxt}>Skipped: {result.skipped} invalid rows</Text>}
          <Text style={s.batchTxt}>Batch ID: {result.batchId}</Text>
        </View>
      )}

      <TouchableOpacity style={[s.btn, !file && s.btnDisabled]} onPress={handleImport} disabled={!file || loading}>
        <Text style={s.btnTxt}>Import Leads</Text>
      </TouchableOpacity>

      {result && (
        <TouchableOpacity style={s.doneBtn} onPress={() => navigation.goBack()}>
          <Text style={s.doneTxt}>View Leads →</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC', padding: 16 },
  infoBox: { backgroundColor: '#EFF6FF', borderRadius: 12, padding: 14, marginBottom: 20, borderWidth: 1, borderColor: '#BFDBFE' },
  infoTitle: { fontSize: 14, fontWeight: '700', color: '#1E40AF', marginBottom: 6 },
  infoTxt: { fontSize: 12, color: '#3B82F6', marginBottom: 2 },
  pickBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 16, borderWidth: 2, borderColor: '#E5E7EB', borderStyle: 'dashed', marginBottom: 20, gap: 12 },
  pickIcon: { fontSize: 28 },
  pickTxt: { fontSize: 14, color: '#374151', flex: 1 },
  resultBox: { backgroundColor: '#F0FDF4', borderRadius: 12, padding: 14, marginBottom: 20, borderWidth: 1, borderColor: '#86EFAC' },
  resultTitle: { fontSize: 14, fontWeight: '700', color: '#166534', marginBottom: 6 },
  resultTxt: { fontSize: 13, color: '#166534' },
  batchTxt: { fontSize: 11, color: '#9CA3AF', marginTop: 4 },
  btn: { backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#93C5FD' },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
  doneBtn: { alignItems: 'center', padding: 16 },
  doneTxt: { color: '#1E40AF', fontWeight: '600', fontSize: 15 },
});

export default ImportLeadsScreen;