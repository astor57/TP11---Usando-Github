import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert,
  Switch
} from 'react-native';
import { colors, typography, spacing, borderRadius } from '../styles/globalStyles';
import ProfileCard from '../components/ProfileCard';

const ProfileScreen = ({ navigation }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);

  const [userProfiles, setUserProfiles] = useState([
    {
      id: 1,
      name: 'Ana García',
      email: 'ana.garcia@ejemplo.com',
      role: 'Desarrolladora Frontend',
      avatar: null,
    },
    {
      id: 2,
      name: 'Carlos López',
      email: 'carlos.lopez@ejemplo.com',
      role: 'Desarrollador Backend',
      avatar: null,
    },
    {
      id: 3,
      name: 'María Rodríguez',
      email: 'maria.rodriguez@ejemplo.com',
      role: 'Diseñadora UX/UI',
      avatar: null,
    },
  ]);

  const handleEditProfile = (profileData) => {
    Alert.alert(
      'Editar Perfil',
      `¿Quieres editar el perfil de ${profileData.name}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Editar', 
          onPress: () => {
            Alert.alert('Función de edición', 'Esta funcionalidad se implementará en una futura versión.');
          }
        }
      ]
    );
  };

  const handleDeleteProfile = (profileId) => {
    setUserProfiles(prev => prev.filter(profile => profile.id !== profileId));
    Alert.alert('Perfil eliminado', 'El perfil ha sido eliminado exitosamente.');
  };

  const SettingItem = ({ title, subtitle, icon, onPress, isSwitch = false, switchValue, onSwitchChange }) => (
    <TouchableOpacity 
      style={styles.settingItem}
      onPress={onPress}
      disabled={isSwitch}
    >
      <View style={styles.settingLeft}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {isSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: colors.gray[300], true: colors.primary }}
          thumbColor={colors.white}
        />
      ) : (
        <Text style={styles.settingArrow}>›</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>👤 Perfil</Text>
        <Text style={styles.headerSubtitle}>
          Gestiona tu información y configuraciones
        </Text>
      </View>

      <View style={styles.content}>
        {/* Perfil principal */}
        <View style={styles.mainProfileSection}>
          <Text style={styles.sectionTitle}>Mi Perfil</Text>
          <ProfileCard
            name="Desarrollador Colaborativo"
            email="dev@colaborativo.com"
            role="Full Stack Developer"
            onEdit={handleEditProfile}
            onDelete={() => Alert.alert('No se puede eliminar', 'No puedes eliminar tu perfil principal.')}
          />
        </View>

        {/* Configuraciones */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Configuraciones</Text>
          <View style={styles.settingsCard}>
            <SettingItem
              title="Modo Oscuro"
              subtitle="Cambiar entre tema claro y oscuro"
              icon="🌙"
              isSwitch={true}
              switchValue={isDarkMode}
              onSwitchChange={setIsDarkMode}
            />
            <SettingItem
              title="Notificaciones"
              subtitle="Recibir notificaciones push"
              icon="🔔"
              isSwitch={true}
              switchValue={notificationsEnabled}
              onSwitchChange={setNotificationsEnabled}
            />
            <SettingItem
              title="Auto-guardado"
              subtitle="Guardar cambios automáticamente"
              icon="💾"
              isSwitch={true}
              switchValue={autoSaveEnabled}
              onSwitchChange={setAutoSaveEnabled}
            />
            <SettingItem
              title="Información de la App"
              subtitle="Versión 1.0.0"
              icon="ℹ️"
              onPress={() => Alert.alert('Información', 'React Native Colab v1.0.0\nDesarrollado con ❤️ por el equipo')}
            />
            <SettingItem
              title="Acerca de Git"
              subtitle="Aprende sobre control de versiones"
              icon="📚"
              onPress={() => Alert.alert('Git & GitHub', 'Git es un sistema de control de versiones distribuido que permite el trabajo colaborativo en proyectos de software.')}
            />
          </View>
        </View>

        {/* Equipo de desarrollo */}
        <View style={styles.teamSection}>
          <Text style={styles.sectionTitle}>Equipo de Desarrollo</Text>
          {userProfiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              name={profile.name}
              email={profile.email}
              role={profile.role}
              onEdit={() => handleEditProfile(profile)}
              onDelete={() => handleDeleteProfile(profile.id)}
            />
          ))}
        </View>

        {/* Estadísticas del proyecto */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Estadísticas del Proyecto</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>15</Text>
              <Text style={styles.statLabel}>Commits</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Pull Requests</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Ramas</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>100%</Text>
              <Text style={styles.statLabel}>Code Review</Text>
            </View>
          </View>
        </View>

        {/* Acciones rápidas */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Acciones</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={[styles.actionButton, styles.primaryButton]}
              onPress={() => navigation.navigate('Home')}
            >
              <Text style={styles.actionButtonText}>🏠 Ir al Inicio</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.actionButton, styles.secondaryButton]}
              onPress={() => navigation.navigate('Contact')}
            >
              <Text style={styles.secondaryButtonText}>📞 Contacto</Text>
            </TouchableOpacity>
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
    backgroundColor: colors.secondary,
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
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  mainProfileSection: {
    marginBottom: spacing.lg,
  },
  settingsSection: {
    marginBottom: spacing.lg,
  },
  settingsCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    ...typography.body,
    fontWeight: '600',
  },
  settingSubtitle: {
    ...typography.caption,
    color: colors.gray[600],
    marginTop: spacing.xs,
  },
  settingArrow: {
    fontSize: 20,
    color: colors.gray[400],
  },
  teamSection: {
    marginBottom: spacing.lg,
  },
  statsSection: {
    marginBottom: spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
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
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.gray[600],
    marginTop: spacing.xs,
  },
  actionsSection: {
    marginBottom: spacing.lg,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginHorizontal: spacing.xs,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  secondaryButton: {
    backgroundColor: colors.light,
  },
  actionButtonText: {
    ...typography.button,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.dark,
  },
});

export default ProfileScreen;
