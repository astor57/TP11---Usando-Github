import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing, borderRadius } from '../styles/globalStyles';

const Greeting = ({ name = 'Usuario', onGreetingPress }) => {
  const [greeting, setGreeting] = useState('');
  const [greetingCount, setGreetingCount] = useState(0);

  // Determinar el saludo según la hora del día
  useEffect(() => {
    const hour = new Date().getHours();
    let newGreeting = '';
    
    if (hour < 12) {
      newGreeting = '¡Buenos días';
    } else if (hour < 18) {
      newGreeting = '¡Buenas tardes';
    } else {
      newGreeting = '¡Buenas noches';
    }
    
    setGreeting(newGreeting);
  }, []);

  const handleGreetingPress = () => {
    setGreetingCount(prev => prev + 1);
    if (onGreetingPress) {
      onGreetingPress(greetingCount + 1);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.greetingCard} 
        onPress={handleGreetingPress}
        activeOpacity={0.8}
      >
        <Text style={styles.greetingText}>
          {greeting}, {name}! 👋
        </Text>
        <Text style={styles.subtitle}>
          Toca para saludar
        </Text>
        {greetingCount > 0 && (
          <Text style={styles.counter}>
            Saludos: {greetingCount}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.md,
  },
  greetingCard: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  greetingText: {
    ...typography.h2,
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.caption,
    color: colors.white,
    opacity: 0.9,
    marginBottom: spacing.sm,
  },
  counter: {
    ...typography.body,
    color: colors.white,
    fontWeight: '600',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.round,
  },
});

export default Greeting;
