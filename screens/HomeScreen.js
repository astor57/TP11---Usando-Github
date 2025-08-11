import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert 
} from 'react-native';
import { colors, typography, spacing, borderRadius } from '../styles/globalStyles';
import Greeting from '../components/Greeting';
import Counter from '../components/Counter';

const HomeScreen = ({ navigation }) => {
  const [greetingCount, setGreetingCount] = useState(0);
  const [counterValue, setCounterValue] = useState(0);

  const handleGreetingPress = (count) => {
    setGreetingCount(count);
    if (count % 5 === 0) {
      Alert.alert('¡Felicitaciones!', `Has saludado ${count} veces. ¡Eres muy sociable!`);
    }
  };

  const handleCounterChange = (value) => {
    setCounterValue(value);
  };

  const navigateToScreen = (screenName) => {
    navigation.navigate(screenName);
  };

  const QuickActionButton = ({ title, icon, onPress, color = colors.primary }) => (
    <TouchableOpacity 
      style={[styles.quickActionButton, { backgroundColor: color }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.quickActionIcon}>{icon}</Text>
      <Text style={styles.quickActionText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏠 Inicio</Text>
        <Text style={styles.headerSubtitle}>
          Bienvenido a nuestra aplicación colaborativa
        </Text>
      </View>

      <View style={styles.content}>
        {/* Componente Greeting */}
        <Greeting 
          name="Desarrollador" 
          onGreetingPress={handleGreetingPress}
        />

        {/* Estadísticas rápidas */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{greetingCount}</Text>
            <Text style={styles.statLabel}>Saludos</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{counterValue}</Text>
            <Text style={styles.statLabel}>Contador</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Pantallas</Text>
          </View>
        </View>

        {/* Componente Counter */}
        <Counter 
          initialValue={0}
          minValue={-5}
          maxValue={15}
          onValueChange={handleCounterChange}
        />

        {/* Acciones rápidas */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
          <View style={styles.quickActionsGrid}>
            <QuickActionButton
              title="Perfil"
              icon="👤"
              onPress={() => navigateToScreen('Profile')}
              color={colors.secondary}
            />
            <QuickActionButton
              title="Contacto"
              icon="📞"
              onPress={() => navigateToScreen('Contact')}
              color={colors.success}
            />
            <QuickActionButton
              title="Info"
              icon="ℹ️"
              onPress={() => Alert.alert('Información', 'Esta es una aplicación de práctica colaborativa con Git y GitHub.')}
              color={colors.warning}
            />
            <QuickActionButton
              title="Git"
              icon="📚"
              onPress={() => Alert.alert('Git & GitHub', 'Trabajo colaborativo con control de versiones.')}
              color={colors.danger}
            />
          </View>
        </View>

        {/* Información del proyecto */}
        <View style={styles.projectInfo}>
          <Text style={styles.sectionTitle}>Sobre el Proyecto</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              Esta aplicación fue desarrollada como ejercicio colaborativo para practicar:
            </Text>
            <View style={styles.featureList}>
              <Text style={styles.featureItem}>• Trabajo con Git y GitHub</Text>
              <Text style={styles.featureItem}>• Desarrollo en React Native</Text>
              <Text style={styles.featureItem}>• Resolución de conflictos</Text>
              <Text style={styles.featureItem}>• Code reviews</Text>
              <Text style={styles.featureItem}>• Trabajo en equipo</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  headerTitle: {
    ...typography.h1,
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  headerSubtitle: {
    ...typography.body,
    color: colors.white,
    textAlign: 'center',
    opacity: 0.9,
  },
  content: {
    padding: spacing.md,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    marginHorizontal: spacing.xs,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.gray[600],
    marginTop: spacing.xs,
  },
  quickActionsContainer: {
    marginVertical: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    width: '48%',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  quickActionText: {
    ...typography.body,
    color: colors.white,
    fontWeight: '600',
  },
  projectInfo: {
    marginVertical: spacing.lg,
  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  infoText: {
    ...typography.body,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  featureList: {
    marginTop: spacing.sm,
  },
  featureItem: {
    ...typography.body,
    color: colors.gray[700],
    marginBottom: spacing.xs,
  },
});

export default HomeScreen;
