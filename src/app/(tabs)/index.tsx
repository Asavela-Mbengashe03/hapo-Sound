import React, { useState } from 'react';
import { StyleSheet, TextInput, Pressable, ActivityIndicator, Alert } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/src/components/themed-text';
import { ThemedView } from '@/src/components/themed-view';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return false;
    }
    if (password.length < 6) {
      Alert.alert('Password too short', 'Password must be at least 6 characters.');
      return false;
    }
    return true;
  };

  const onSignIn = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      // Replace this block with real auth call (Supabase, API, etc.)
      await new Promise((res) => setTimeout(res, 900));
      router.replace('/explore');
    } catch (err) {
      Alert.alert('Sign in failed', String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <Image source={require('@/assets/images/Gemini_Generated_Image_v65uo9v65uo9v65u.png')} style={styles.reactLogo} />
      <ThemedText type="title" style={styles.title}>
        Welcome back
      </ThemedText>
      <ThemedText style={styles.subtitle}>Sign in to continue</ThemedText>

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
        placeholderTextColor="#9aa0a6"
      />

      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        placeholderTextColor="#9aa0a6"
      />

      <Pressable style={styles.button} onPress={onSignIn} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <ThemedText type="defaultSemiBold" style={styles.buttonText}>
            Sign in
          </ThemedText>
        )}
      </Pressable>

      <Pressable onPress={() => router.push('/modal')} style={styles.help}>
        <ThemedText type="link">Forgot password / Need help?</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 18,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    maxWidth: 420,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e6edf1ff',
    paddingHorizontal: 12,
    marginBottom: 12,
    color: '#ffffffff',
    backgroundColor: 'transparent',
  },
  button: {
    width: '100%',
    maxWidth: 420,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    backgroundColor: '#333333',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
  },
  help: {
    marginTop: 12,
  },
  reactLogo: {
    width: 240,
    height: 240,
    marginTop: -150,
    resizeMode: 'contain',
  },
});
