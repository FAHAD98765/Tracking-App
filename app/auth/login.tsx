import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Missing info', 'Please enter email and password');
      return;
    }
    if (email === 'test@example.com' && password === '123456') {
      router.replace('/Tabs');
    } else {
      Alert.alert('Invalid', 'Wrong credentials');
    }
  };
  return (
    <LinearGradient colors={['#5db534ff', '#a8e063']} style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 32, color: 'white', fontWeight: 'bold', marginBottom: 40 }}>Welcome Back</Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#ccc"
        value={email}
        onChangeText={setEmail}
        style={{
          width: '80%',
          backgroundColor: 'rgba(255,255,255,0.2)',
          padding: 15,
          borderRadius: 10,
          color: 'white',
          marginBottom: 15,
        }}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#ccc"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{
          width: '80%',
          backgroundColor: 'rgba(255,255,255,0.2)',
          padding: 15,
          borderRadius: 10,
          color: 'white',
          marginBottom: 25,
        }}
      />

      <TouchableOpacity
        onPress={handleLogin}
        style={{
          width: '80%',
          backgroundColor: '#34C759',
          padding: 15,
          borderRadius: 10,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '600' }}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/auth/register')} style={{ marginTop: 20 }}>
        <Text style={{ color: 'white' }}>Don’t have an account? Register</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}
