import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import useSteps from '@/hooks/Use-Steps';

export default function TrackScreen() {
  const { isAvailable, steps, isTracking, startTracking, stopTracking } = useSteps();
  const goal = 8000;
  const calories = (steps * 0.04).toFixed(0);
  const distance = (steps * 0.0008).toFixed(2);

  if (!isAvailable) {
    return (
      <LinearGradient colors={['#000', '#0a0a0a', '#0f0f0f']} style={styles.container}>
        <Text style={styles.unsupported}>Step counting not supported on this device 😢</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#000', '#0a0a0a', '#0f0f0f']} style={styles.container}>
      <Text style={styles.title}>Today's Progress</Text>

      <View style={styles.statCard}>
        <Text style={styles.statNumber}>{steps}</Text>
        <Text style={styles.statLabel}>Steps</Text>
        <View style={styles.goalBar}>
          <View style={[styles.goalProgress, { width: `${Math.min((steps / goal) * 100, 100)}%` }]} />
        </View>
        <Text style={styles.goalText}>{steps}/{goal} steps</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.smallCard}>
          <Ionicons name="flame" size={28} color="#FF3B30" />
          <Text style={styles.smallValue}>{calories}</Text>
          <Text style={styles.smallLabel}>Calories</Text>
        </View>
        <View style={styles.smallCard}>
          <Ionicons name="walk" size={28} color="#34C759" />
          <Text style={styles.smallValue}>{distance} km</Text>
          <Text style={styles.smallLabel}>Distance</Text>
        </View>
      </View>

      {/* Tracking toggle button */}
      <TouchableOpacity
        style={[
          styles.trackBtn,
          { backgroundColor: isTracking ? '#FF3B30' : '#34C759' },
        ]}
        onPress={isTracking ? stopTracking : startTracking}
      >
        <Ionicons
          name={isTracking ? 'pause-circle' : 'play-circle'}
          size={26}
          color="#000"
        />
        <Text style={styles.trackText}>
          {isTracking ? 'Stop Tracking' : 'Start Tracking'}
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 25,
  },
  statCard: {
    backgroundColor: '#1c1c1e',
    borderRadius: 24,
    paddingVertical: 35,
    paddingHorizontal: 20,
    alignItems: 'center',
    width: '100%',
    marginBottom: 25,
    shadowColor: '#34C759',
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  statNumber: {
    color: '#34C759',
    fontSize: 56,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 15,
  },
  goalBar: {
    height: 8,
    width: '90%',
    backgroundColor: '#333',
    borderRadius: 5,
    overflow: 'hidden',
  },
  goalProgress: {
    height: 8,
    backgroundColor: '#34C759',
  },
  goalText: {
    color: '#888',
    fontSize: 13,
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  smallCard: {
    backgroundColor: '#1c1c1e',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 6,
  },
  smallValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },
  smallLabel: {
    color: '#aaa',
    fontSize: 14,
    marginTop: 4,
  },
  trackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 30,
    marginTop: 40,
  },
  trackText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  unsupported: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 100,
    paddingHorizontal: 20,
  },
});
