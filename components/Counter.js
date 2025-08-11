import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { colors, typography, spacing, borderRadius } from '../styles/globalStyles';

const Counter = ({ initialValue = 0, minValue = -10, maxValue = 10, onValueChange }) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => {
    if (count < maxValue) {
      const newValue = count + 1;
      setCount(newValue);
      if (onValueChange) {
        onValueChange(newValue);
      }
    } else {
      Alert.alert('Límite alcanzado', `No puedes incrementar más allá de ${maxValue}`);
    }
  };

  const decrement = () => {
    if (count > minValue) {
      const newValue = count - 1;
      setCount(newValue);
      if (onValueChange) {
        onValueChange(newValue);
      }
    } else {
      Alert.alert('Límite alcanzado', `No puedes decrementar más allá de ${minValue}`);
    }
  };

  const reset = () => {
    setCount(initialValue);
    if (onValueChange) {
      onValueChange(initialValue);
    }
  };

  const getCountColor = () => {
    if (count > 0) return colors.success;
    if (count < 0) return colors.danger;
    return colors.gray[600];
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contador Interactivo</Text>
      
      <View style={styles.counterDisplay}>
        <Text style={[styles.countText, { color: getCountColor() }]}>
          {count}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.decrementButton]} 
          onPress={decrement}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.resetButton]} 
          onPress={reset}
          activeOpacity={0.8}
        >
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.incrementButton]} 
          onPress={increment}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.limitsContainer}>
        <Text style={styles.limitsText}>
          Límites: {minValue} a {maxValue}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginVertical: spacing.md,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    ...typography.h3,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  counterDisplay: {
    backgroundColor: colors.light,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    marginVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  decrementButton: {
    backgroundColor: colors.danger,
  },
  incrementButton: {
    backgroundColor: colors.success,
  },
  resetButton: {
    backgroundColor: colors.gray[300],
    width: 80,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  resetButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.dark,
  },
  limitsContainer: {
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  limitsText: {
    ...typography.caption,
    color: colors.gray[600],
  },
});

export default Counter;
