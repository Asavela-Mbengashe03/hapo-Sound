import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function Signup() {
	const router = useRouter();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirm, setConfirm] = useState('');
	const [loading, setLoading] = useState(false);

	function validate() {
		if (!email.includes('@')) {
			Alert.alert('Invalid email', 'Please enter a valid email address');
			return false;
		}
		if (password.length < 6) {
			Alert.alert('Weak password', 'Password must be at least 6 characters');
			return false;
		}
		if (password !== confirm) {
			Alert.alert('Passwords do not match', 'Please confirm your password');
			return false;
		}
		return true;
	}

	async function onSignup() {
		if (!validate()) return;
		setLoading(true);
		try {
			// Mock signup: replace with real auth call (Supabase/REST)
			await new Promise((res) => setTimeout(res, 900));
			router.replace('/explore');
		} catch (err) {
			Alert.alert('Signup failed', 'Unable to complete signup');
		} finally {
			setLoading(false);
		}
	}

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Create account</Text>

			<TextInput
				value={email}
				onChangeText={setEmail}
				placeholder="Email"
				keyboardType="email-address"
				autoCapitalize="none"
				style={styles.input}
			/>

			<TextInput
				value={password}
				onChangeText={setPassword}
				placeholder="Password"
				secureTextEntry
				style={styles.input}
			/>

			<TextInput
				value={confirm}
				onChangeText={setConfirm}
				placeholder="Confirm password"
				secureTextEntry
				style={styles.input}
			/>

			<Pressable style={[styles.button, loading && styles.buttonDisabled]} onPress={onSignup} disabled={loading}>
				<Text style={styles.buttonText}>{loading ? 'Signing up...' : 'Sign up'}</Text>
			</Pressable>

         <Pressable style={[styles.button, loading && styles.buttonDisabled]} onPress={onSignup} disabled={loading}>
				<Text style={styles.buttonText}>{loading ? 'Signing up...' : 'Hapo Radio'}</Text>
			</Pressable>

			<Pressable onPress={() => router.replace('/(tabs)')} style={styles.backLink}>
				<Text style={styles.backText}>Already have an account? Log in</Text>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 20,
		paddingTop: 80,
		backgroundColor: '#ffffff',
	},
	title: {
		fontSize: 28,
		fontWeight: '800',
		marginBottom: 24,
		textAlign: 'center',
	},
	input: {
		borderWidth: 1,
		borderColor: '#ddd',
		borderRadius: 8,
		paddingHorizontal: 12,
		paddingVertical: 10,
		marginBottom: 12,
		backgroundColor: '#fff',
	},
	button: {
		backgroundColor: '#007aff',
		paddingVertical: 12,
		borderRadius: 10,
		alignItems: 'center',
		marginTop: 8,
	},
	buttonDisabled: {
		opacity: 0.6,
	},
	buttonText: {
		color: '#fff',
		fontWeight: '700',
		fontSize: 16,
	},
	backLink: {
		marginTop: 16,
		alignItems: 'center',
	},
	backText: {
		color: '#333',
		textDecorationLine: 'underline',
	},
});
