import React, { useState } from 'react';
import { StyleSheet, Text, View, KeyboardAvoidingView, ScrollView, Platform, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/theme';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const { login, loading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    let valid = true;
    let newErrors = {};

    if (!name) {
      newErrors.name = 'Nama lengkap wajib diisi';
      valid = false;
    }

    if (!email) {
      newErrors.email = 'Email wajib diisi';
      valid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        newErrors.email = 'Format email tidak valid';
        valid = false;
      } else if (!email.toLowerCase().endsWith('.ac.id')) {
        newErrors.email = 'Harus menggunakan email kampus (.ac.id)';
        valid = false;
      }
    }

    if (!password) {
      newErrors.password = 'Password wajib diisi';
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password minimal harus 6 karakter';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    const result = await login(email, password);
    if (!result.success) {
      Alert.alert('Login Gagal', result.error || 'Terjadi kesalahan saat masuk');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="storefront" size={48} color={COLORS.primary} />
          </View>
          <Text style={styles.title}>Selamat Datang di KampusMarket</Text>
          <Text style={styles.subtitle}>Masuk untuk mulai bertransaksi di kampus.</Text>
        </View>

        <View style={styles.form}>
          <CustomInput
            label="Nama Lengkap"
            placeholder="Nama Lengkap"
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (errors.name) setErrors({ ...errors, name: '' });
            }}
            error={errors.name}
          />

          <CustomInput
            label="Email"
            placeholder="email@kampus.ac.id"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (errors.email) setErrors({ ...errors, email: '' });
            }}
            keyboardType="email-address"
            error={errors.email}
          />

          <View style={styles.passwordContainer}>
            <CustomInput
              label="Password"
              placeholder="••••••••"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) setErrors({ ...errors, password: '' });
              }}
              secureTextEntry
              error={errors.password}
            />
            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotText}>Lupa Password?</Text>
            </TouchableOpacity>
          </View>

          <CustomButton
            title="Masuk"
            onPress={handleLogin}
            loading={loading}
            style={styles.loginButton}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Belum punya akun?{' '}
            <Text style={styles.linkText}>Daftar sekarang</Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    marginBottom: 16,
  },
  title: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 24,
    color: COLORS.onBackground,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  passwordContainer: {
    position: 'relative',
  },
  forgotPassword: {
    position: 'absolute',
    right: 0,
    top: 0,
  },
  forgotText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.primary,
  },
  loginButton: {
    marginTop: 16,
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
  },
  footerText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: COLORS.onSurfaceVariant,
  },
  linkText: {
    fontFamily: 'Inter-Bold',
    color: COLORS.onBackground,
    textDecorationLine: 'underline',
  },
});
