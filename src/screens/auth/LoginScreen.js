import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { getLocation } from '../../utils/location';
import LoadingOverlay from '../../components/LoadingOverlay';

const LoginScreen = ({ navigation }) => {
  const { loginWithPassword } = useAuth();
  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const isEmail = emailOrMobile.includes('@');

  const handleLogin = async () => {
    if (!emailOrMobile || !password) {
      Alert.alert('Error', 'Please enter your email/mobile and password');
      return;
    }
    setLoading(true);
    try {
      const coords = await getLocation();
      const creds = isEmail
        ? { email: emailOrMobile, password }
        : { mobile: emailOrMobile, password };
      await loginWithPassword(creds, coords || {});
    } catch (err) {
      Alert.alert('Login Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {loading && <LoadingOverlay />}
        <View style={styles.header}>
          <Text style={styles.logo}>🏗️</Text>
          <Text style={styles.title}>Survey App</Text>
          <Text style={styles.sub}>Pentagon / AIQA Labs</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Email or Mobile</Text>
          <TextInput
            style={styles.input}
            placeholder="email@company.com or 9000000001"
            value={emailOrMobile}
            onChangeText={setEmailOrMobile}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.btn} onPress={handleLogin} disabled={loading}>
            <Text style={styles.btnText}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkBtn} onPress={() => navigation.navigate('OTP')}>
            <Text style={styles.linkText}>Login with OTP instead</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8FAFC', paddingHorizontal: 24, paddingTop: 80 },
  header: { alignItems: 'center', marginBottom: 48 },
  logo: { fontSize: 56, marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '800', color: '#1E40AF' },
  sub: { fontSize: 13, color: '#9CA3AF', marginTop: 4 },
  form: { backgroundColor: '#fff', borderRadius: 20, padding: 24, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, elevation: 4 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6, marginTop: 14 },
  input: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 14, fontSize: 15, backgroundColor: '#F9FAFB' },
  btn: { backgroundColor: '#1E40AF', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 24 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  linkBtn: { alignItems: 'center', marginTop: 16, padding: 8 },
  linkText: { color: '#1E40AF', fontSize: 14, fontWeight: '500' },
});

export default LoginScreen;