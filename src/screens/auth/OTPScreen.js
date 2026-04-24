import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { sendOTP } from '../../api/auth.api';
import LoadingOverlay from '../../components/LoadingOverlay';

const OTPScreen = ({ navigation }) => {
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!mobile || mobile.length < 10) {
      Alert.alert('Error', 'Enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    try {
      await sendOTP(mobile);
      navigation.navigate('VerifyOTP', { mobile });
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        {loading && <LoadingOverlay />}
        <Text style={styles.title}>OTP Login</Text>
        <Text style={styles.sub}>Enter your registered mobile number</Text>

        <TextInput
          style={styles.input}
          placeholder="10-digit mobile number"
          value={mobile}
          onChangeText={setMobile}
          keyboardType="number-pad"
          maxLength={10}
        />

        <TouchableOpacity style={styles.btn} onPress={handleSend} disabled={loading}>
          <Text style={styles.btnText}>Send OTP</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.link} onPress={() => navigation.goBack()}>
          <Text style={styles.linkText}>← Back to password login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', paddingHorizontal: 24, paddingTop: 100 },
  title: { fontSize: 26, fontWeight: '800', color: '#1E40AF', marginBottom: 8 },
  sub: { fontSize: 14, color: '#6B7280', marginBottom: 32 },
  input: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 14, fontSize: 18, backgroundColor: '#fff', letterSpacing: 2, marginBottom: 20 },
  btn: { backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  link: { alignItems: 'center', marginTop: 20 },
  linkText: { color: '#1E40AF', fontSize: 14 },
});

export default OTPScreen;