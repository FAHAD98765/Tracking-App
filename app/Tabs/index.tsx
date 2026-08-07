import React, { useEffect, useState } from 'react';
import { View, Text, Switch, TouchableOpacity, ScrollView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [useMiles, setUseMiles] = useState(false);
  const [reminders, setReminders] = useState(false);

  // Load saved settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const darkMode = await AsyncStorage.getItem('settings-dark');
        const miles = await AsyncStorage.getItem('settings-miles');
        const remind = await AsyncStorage.getItem('settings-reminders');

        if (darkMode === 'true') setIsDarkMode(true);
        if (miles === 'true') setUseMiles(true);
        if (remind === 'true') setReminders(true);
      } catch (e) {
        console.log('⚠️ Failed to load settings', e);
      }
    };
    loadSettings();
  }, []);

  // Save setting changes
  const saveSetting = async (key: string, value: boolean) => {
    try {
      await AsyncStorage.setItem(key, value.toString());
    } catch (e) {
      console.log('⚠️ Failed to save setting', e);
    }
  };

  const handleToggleDark = () => {
    const newValue = !isDarkMode;
    setIsDarkMode(newValue);
    saveSetting('settings-dark', newValue);
  };

  const handleToggleMiles = () => {
    const newValue = !useMiles;
    setUseMiles(newValue);
    saveSetting('settings-miles', newValue);
  };

  const handleToggleReminders = () => {
    const newValue = !reminders;
    setReminders(newValue);
    saveSetting('settings-reminders', newValue);
  };

  const aboutApp = () => {
    Alert.alert(
      'About Fitness Tracker',
      'Version 1.0.0\n\nBuilt with ❤️ using React Native + Expo.\nYour steps, your journey, your motivation.'
    );
  };

  return (
    <LinearGradient
      colors={isDarkMode ? ['#141e30', '#243b55'] : ['#00b4db', '#0083b0']}
      style={{ flex: 1, paddingTop: 60 }}
    >
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 60 }}>
        <Text style={{ fontSize: 26, color: 'white', fontWeight: 'bold', marginBottom: 20 }}>
          App Settings ⚙️
        </Text>

        {/* Dark Mode */}
        <View
          style={{
            backgroundColor: 'rgba(255,255,255,0.15)',
            borderRadius: 12,
            padding: 16,
            marginBottom: 15,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="moon" size={26} color="white" style={{ marginRight: 10 }} />
            <Text style={{ color: 'white', fontSize: 16 }}>Dark Mode</Text>
          </View>
          <Switch value={isDarkMode} onValueChange={handleToggleDark} thumbColor="white" />
        </View>

        {/* Unit Preference */}
        <View
          style={{
            backgroundColor: 'rgba(255,255,255,0.15)',
            borderRadius: 12,
            padding: 16,
            marginBottom: 15,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="walk" size={26} color="white" style={{ marginRight: 10 }} />
            <Text style={{ color: 'white', fontSize: 16 }}>Use Miles (instead of KM)</Text>
          </View>
          <Switch value={useMiles} onValueChange={handleToggleMiles} thumbColor="white" />
        </View>

        {/* Reminders */}
        <View
          style={{
            backgroundColor: 'rgba(255,255,255,0.15)',
            borderRadius: 12,
            padding: 16,
            marginBottom: 15,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="notifications" size={26} color="white" style={{ marginRight: 10 }} />
            <Text style={{ color: 'white', fontSize: 16 }}>Daily Reminders</Text>
          </View>
          <Switch value={reminders} onValueChange={handleToggleReminders} thumbColor="white" />
        </View>

        {/* About App */}
        <TouchableOpacity
          onPress={aboutApp}
          style={{
            marginTop: 25,
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>About App</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}
