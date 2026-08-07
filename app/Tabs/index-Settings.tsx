import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');

  // Load saved user data on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedName = await AsyncStorage.getItem('user-name');
        const savedWeight = await AsyncStorage.getItem('user-weight');
        const savedHeight = await AsyncStorage.getItem('user-height');

        if (savedName) setName(savedName);
        if (savedWeight) setWeight(savedWeight);
        if (savedHeight) setHeight(savedHeight);
      } catch (e) {
        console.log('⚠️ Failed to load profile', e);
      }
    };

    loadProfile();
  }, []);

  const saveProfile = async () => {
    try {
      await AsyncStorage.setItem('user-name', name);
      await AsyncStorage.setItem('user-weight', weight);
      await AsyncStorage.setItem('user-height', height);
      Alert.alert('✅ Saved', 'Profile information updated successfully.');
    } catch (e) {
      Alert.alert('⚠️ Error', 'Failed to save profile.');
    }
  };

  const resetAllData = async () => {
    Alert.alert('⚠️ Confirm Reset', 'This will delete all saved data. Continue?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Yes, Reset',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.clear();
          setName('');
          setWeight('');
          setHeight('');
          Alert.alert('🧹 Cleared', 'All app data has been reset.');
        },
      },
    ]);
  };

  return (
    <LinearGradient colors={['#0f2027', '#203a43', '#2c5364']} style={{ flex: 1, paddingTop: 60 }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 60 }}>
        <Text style={{ fontSize: 26, color: 'white', fontWeight: 'bold', marginBottom: 20 }}>
          Profile & Settings ⚙️
        </Text>

        {/* Name Input */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ color: '#d1d1d1', marginBottom: 6 }}>Name</Text>
          <TextInput
            placeholder="Enter your name"
            placeholderTextColor="#aaa"
            style={{
              backgroundColor: 'rgba(255,255,255,0.15)',
              color: 'white',
              borderRadius: 10,
              paddingHorizontal: 15,
              paddingVertical: 12,
              fontSize: 16,
            }}
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Weight Input */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ color: '#d1d1d1', marginBottom: 6 }}>Weight (kg)</Text>
          <TextInput
            placeholder="e.g. 70"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            style={{
              backgroundColor: 'rgba(255,255,255,0.15)',
              color: 'white',
              borderRadius: 10,
              paddingHorizontal: 15,
              paddingVertical: 12,
              fontSize: 16,
            }}
            value={weight}
            onChangeText={setWeight}
          />
        </View>

        {/* Height Input */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{ color: '#d1d1d1', marginBottom: 6 }}>Height (cm)</Text>
          <TextInput
            placeholder="e.g. 175"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            style={{
              backgroundColor: 'rgba(255,255,255,0.15)',
              color: 'white',
              borderRadius: 10,
              paddingHorizontal: 15,
              paddingVertical: 12,
              fontSize: 16,
            }}
            value={height}
            onChangeText={setHeight}
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity activeOpacity={0.9} onPress={saveProfile}>
          <LinearGradient
            colors={['#56ab2f', '#a8e063']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              paddingVertical: 14,
              borderRadius: 12,
              alignItems: 'center',
              marginBottom: 25,
            }}
          >
            <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>Save Profile</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Reset Button */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={resetAllData}
          style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#ff6b6b', fontSize: 16, fontWeight: '600' }}>
            Reset All Data
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}
