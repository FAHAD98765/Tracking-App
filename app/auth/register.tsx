import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

export default function StripeStyledForm() {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (!cardNumber || !expiry || !cvc || !name || !email) {
      Alert.alert('Missing info', 'Please fill out all fields');
      return;
    }

    Alert.alert('Success', 'Payment form submitted (front-end only)');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#fff' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
        <View style={{ width: '100%', maxWidth: 400, alignSelf: 'center' }}>
          <Text
            style={{
              fontSize: 28,
              fontWeight: '700',
              color: '#1A1F36',
              marginBottom: 30,
              textAlign: 'center',
            }}          >
            Payment Details
          </Text>

          <TextInput
            placeholder="Name on card"
            placeholderTextColor="#9CA3AF"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />

          <TextInput
            placeholder="Email address"
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />

          <TextInput
            placeholder="Card number"
            placeholderTextColor="#9CA3AF"
            keyboardType="numeric"
            value={cardNumber}
            onChangeText={setCardNumber}
            style={styles.input}
          />

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <TextInput
              placeholder="MM/YY"
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
              value={expiry}
              onChangeText={setExpiry}
              style={[styles.input, { flex: 0.48 }]}
            />
            <TextInput
              placeholder="CVC"
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
              secureTextEntry
              value={cvc}
              onChangeText={setCvc}
              style={[styles.input, { flex: 0.48 }]}
            />
          </View>

          <TouchableOpacity
            onPress={handleSubmit}
            style={{
              backgroundColor: '#635BFF',
              paddingVertical: 16,
              borderRadius: 10,
              alignItems: 'center',
              marginTop: 30,
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>Pay Now</Text>
          </TouchableOpacity>

          <Text
            style={{
              textAlign: 'center',
              color: '#6B7280',
              fontSize: 12,
              marginTop: 15,
            }}
          >
            This is a demo payment form (front-end only)
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = {
  input: {
    backgroundColor: '#F9FAFB',
    borderColor: '#E5E7EB',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    color: '#111827',
    fontSize: 16,
    marginBottom: 16,
  },
};
