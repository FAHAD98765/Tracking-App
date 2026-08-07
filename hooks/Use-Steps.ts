import { useEffect, useState } from 'react';
import { Pedometer, Accelerometer } from 'expo-sensors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

export default function useSteps() {
  const [isAvailable, setIsAvailable] = useState(false);
  const [steps, setSteps] = useState(0);
  const [isTracking, setIsTracking] = useState(false);

  let subscription: any = null;
  let accelSub: any = null;

  // 👣 Turn on for fake data (demo/testing)
  const DEMO_MODE = false;

  // Create a unique key per day
  const todayKey = new Date().toISOString().split('T')[0];

  // 🔄 Load saved steps when app starts
  useEffect(() => {
    const initialize = async () => {
      try {
        const saved = await AsyncStorage.getItem(`steps-${todayKey}`);
        if (saved) {
          setSteps(parseInt(saved));
          console.log('📦 Restored steps:', saved);
        }
      } catch (e) {
        console.log('⚠️ Error loading steps', e);
      }

      const available = await Pedometer.isAvailableAsync();
      console.log('📱 Pedometer available?', available);
      setIsAvailable(available);
      if (!available) {
        console.log('⚙️ Falling back to accelerometer...');
      }
    };

    initialize();
  }, []);

  // 💾 Save steps whenever updated
  useEffect(() => {
    const saveSteps = async () => {
      try {
        await AsyncStorage.setItem(`steps-${todayKey}`, steps.toString());
      } catch (e) {
        console.log('⚠️ Failed to save steps', e);
      }
    };
    if (steps > 0) saveSteps();
  }, [steps]);

  // ▶️ Start tracking
  const startTracking = async () => {
    if (isTracking) return;
    setIsTracking(true);
    console.log('▶️ Tracking started...');

    if (DEMO_MODE) {
      let fakeSteps = steps;
      const interval = setInterval(() => {
        fakeSteps += Math.floor(Math.random() * 3);
        setSteps(fakeSteps);
      }, 1000);
      subscription = { remove: () => clearInterval(interval) };
      return;
    }

    const available = await Pedometer.isAvailableAsync();
    if (available) {
      console.log('✅ Using Pedometer sensor');
      subscription = Pedometer.watchStepCount(result => {
        console.log('🚶 Steps:', result.steps);
        setSteps(result.steps);
      });
      return;
    }

    // 🚨 Fallback to accelerometer
    console.log('⚙️ Using Accelerometer fallback');
    setIsAvailable(true);
    let lastStepTime = 0;

    accelSub = Accelerometer.addListener(acc => {
      const magnitude = Math.sqrt(acc.x ** 2 + acc.y ** 2 + acc.z ** 2);
      const now = Date.now();

      if (magnitude > 1.25 && now - lastStepTime > 350) {
        lastStepTime = now;
        setSteps(prev => prev + 1);
      }
    });

    Accelerometer.setUpdateInterval(200);
  };

  // ⏸️ Stop tracking
  const stopTracking = () => {
    console.log('⏸️ Tracking stopped');
    subscription?.remove();
    accelSub?.remove();
    subscription = null;
    accelSub = null;
    setIsTracking(false);
  };

  // 🧹 Cleanup on unmount
  useEffect(() => {
    return () => {
      subscription?.remove();
      accelSub?.remove();
    };
  }, []);

  return {
    isAvailable,
    steps,
    isTracking,
    startTracking,
    stopTracking,
  };
}
