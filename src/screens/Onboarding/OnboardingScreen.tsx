import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../../theme/theme';
import { useAppStore } from '../../store/useAppStore';

export const OnboardingScreen = ({ navigation }: any) => {
  const setUser = useAppStore((state) => state.setUser);

  const completeOnboarding = () => {
    // Mock user creation
    setUser({
      uid: 'user_123',
      gender: 'male',
      age: 28,
      heightCm: 175,
      weightKg: 75,
      bmi: 24.5,
      goal: 'maintain',
      conditions: [],
      fitnessLevel: 'intermediate',
      wearableConnected: false
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome to FitMetrics</Text>
      <Text style={styles.subtitle}>Let's set up your profile to give you the best personalized recommendations.</Text>
      
      <View style={styles.spacer} />
      
      <TouchableOpacity style={styles.button} onPress={completeOnboarding}>
        <Text style={styles.buttonText}>Get Started 🚀</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
    justifyContent: 'center',
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  spacer: {
    height: 50,
  },
  button: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.full,
    alignItems: 'center',
  },
  buttonText: {
    color: theme.colors.background,
    fontSize: 18,
    fontWeight: 'bold',
  }
});
