import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { getLocation } from '../../utils/location';
import LoadingOverlay from '../../components/LoadingOverlay';

const VerifyOTPScreen = ({ route }) => {
  const { mobile } = route.params;
  const { loginWithOTP } = useAuth();
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (otp.length !== 6) {
      Alert.alert('Error', 'Enter the 6-digit OTP');
      return;
    }
    setLoading(true);
    try {
      const coords = await getLocation();
      await loginWithOTP(mobile, otp, coords || {});
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {loading && <LoadingOverlay />}
      <Text style={styles.title}>Enter OTP</Text>
      <Text style={styles.sub}>Sent to {mobile}</Text>

      <TextInput
        style={styles.input}
        placeholder="6-digit OTP"
        value={otp}
        onChangeText={setOtp}
        keyboardType="number-pad"
        maxLength={6}
      />

      <TouchableOpacity style={styles.btn} onPress={handleVerify} disabled={loading}>
        <Text style={styles.btnText}>Verify & Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', paddingHorizontal: 24, paddingTop: 100 },
  title: { fontSize: 26, fontWeight: '800', color: '#1E40AF', marginBottom: 8 },
  sub: { fontSize: 14, color: '#6B7280', marginBottom: 32 },
  input: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 14, fontSize: 24, backgroundColor: '#fff', letterSpacing: 8, textAlign: 'center', marginBottom: 20 },
  btn: { backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

export default VerifyOTPScreen;