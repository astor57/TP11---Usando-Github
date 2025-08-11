import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert,
  Linking
} from 'react-native';
import { colors, typography, spacing, borderRadius } from '../styles/globalStyles';
import ContactForm from '../components/ContactForm';

const ContactScreen = ({ navigation }) => {
  const [contactInfo] = useState({
    email: 'contacto@colaborativo.com',
    phone: '+54 9 11 1234-5678',
    address: 'Buenos Aires, Argentina',
    website: 'https://github.com/react-native-colab',
    github: 'https://github.com/react-native-colab',
  });

  const handleFormSubmit = async (formData) => {
    // Simulación de envío del formulario
    console.log('Datos del formulario:', formData);
    
    // Aquí normalmente se enviaría a un servidor
    Alert.alert(
      '¡Mensaje enviado!',
      `Gracias ${formData.name} por contactarnos.\nTe responderemos a ${formData.email} pronto.`,
      [
        { 
          text: 'OK', 
          onPress: () => {
            // Navegar de vuelta al inicio después de enviar
            navigation.navigate('Home');
          }
        }
      ]
    );
  };

  const openLink = async (url, type) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', `No se puede abrir el ${type}`);
      }
    } catch (error) {
      Alert.alert('Error', `No se pudo abrir el ${type}`);
    }
  };

  const ContactInfoItem = ({ icon, title, value, onPress, isLink = false }) => (
    <TouchableOpacity 
      style={styles.contactInfoItem}
      onPress={onPress}
      disabled={!isLink}
    >
      <Text style={styles.contactIcon}>{icon}</Text>
      <View style={styles.contactText}>
        <Text style={styles.contactTitle}>{title}</Text>
        <Text style={[styles.contactValue, isLink && styles.linkText]}>
          {value}
        </Text>
      </View>
      {isLink && <Text style={styles.linkArrow}>›</Text>}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📞 Contacto</Text>
        <Text style={styles.headerSubtitle}>
          Ponte en contacto con nuestro equipo
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Información de contacto */}
        <View style={styles.contactInfoSection}>
          <Text style={styles.sectionTitle}>Información de Contacto</Text>
          <View style={styles.contactInfoCard}>
            <ContactInfoItem
              icon="📧"
              title="Email"
              value={contactInfo.email}
              onPress={() => openLink(`mailto:${contactInfo.email}`, 'email')}
              isLink={true}
            />
            <ContactInfoItem
              icon="📱"
              title="Teléfono"
              value={contactInfo.phone}
              onPress={() => openLink(`tel:${contactInfo.phone}`, 'teléfono')}
              isLink={true}
            />
            <ContactInfoItem
              icon="📍"
              title="Ubicación"
              value={contactInfo.address}
            />
            <ContactInfoItem
              icon="🌐"
              title="Sitio Web"
              value="github.com/react-native-colab"
              onPress={() => openLink(contactInfo.website, 'sitio web')}
              isLink={true}
            />
            <ContactInfoItem
              icon="📚"
              title="GitHub"
              value="Ver repositorio"
              onPress={() => openLink(contactInfo.github, 'repositorio')}
              isLink={true}
            />
          </View>
        </View>

        {/* Horarios de atención */}
        <View style={styles.hoursSection}>
          <Text style={styles.sectionTitle}>Horarios de Atención</Text>
          <View style={styles.hoursCard}>
            <View style={styles.hourItem}>
              <Text style={styles.dayText}>Lunes - Viernes</Text>
              <Text style={styles.timeText}>9:00 - 18:00</Text>
            </View>
            <View style={styles.hourItem}>
              <Text style={styles.dayText}>Sábados</Text>
              <Text style={styles.timeText}>10:00 - 14:00</Text>
            </View>
            <View style={styles.hourItem}>
              <Text style={styles.dayText}>Domingos</Text>
              <Text style={styles.timeText}>Cerrado</Text>
            </View>
          </View>
        </View>

        {/* Formulario de contacto */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Envíanos un Mensaje</Text>
          <ContactForm onSubmit={handleFormSubmit} />
        </View>

        {/* Información adicional */}
        <View style={styles.additionalInfoSection}>
          <Text style={styles.sectionTitle}>Sobre el Proyecto</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              Este proyecto fue desarrollado como ejercicio colaborativo para practicar:
            </Text>
            <View style={styles.featureList}>
              <Text style={styles.featureItem}>• Control de versiones con Git</Text>
              <Text style={styles.featureItem}>• Trabajo colaborativo en GitHub</Text>
              <Text style={styles.featureItem}>• Desarrollo en React Native</Text>
              <Text style={styles.featureItem}>• Resolución de conflictos</Text>
              <Text style={styles.featureItem}>• Code reviews</Text>
            </View>
            <Text style={styles.infoText}>
              Si tienes preguntas sobre el proyecto o quieres contribuir, no dudes en contactarnos.
            </Text>
          </View>
        </View>

        {/* Botones de navegación */}
        <View style={styles.navigationSection}>
          <View style={styles.navButtons}>
            <TouchableOpacity 
              style={[styles.navButton, styles.primaryButton]}
              onPress={() => navigation.navigate('Home')}
            >
              <Text style={styles.navButtonText}>🏠 Inicio</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.navButton, styles.secondaryButton]}
              onPress={() => navigation.navigate('Profile')}
            >
              <Text style={styles.secondaryNavButtonText}>👤 Perfil</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
  },
  header: {
    backgroundColor: colors.success,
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
    flex: 1,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  contactInfoSection: {
    padding: spacing.md,
  },
  contactInfoCard: {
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
  contactInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  contactIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  contactText: {
    flex: 1,
  },
  contactTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  contactValue: {
    ...typography.caption,
    color: colors.gray[600],
  },
  linkText: {
    color: colors.primary,
  },
  linkArrow: {
    fontSize: 20,
    color: colors.gray[400],
  },
  hoursSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  hoursCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  hourItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  dayText: {
    ...typography.body,
    fontWeight: '600',
  },
  timeText: {
    ...typography.body,
    color: colors.gray[600],
  },
  formSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  additionalInfoSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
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
    marginVertical: spacing.md,
  },
  featureItem: {
    ...typography.body,
    color: colors.gray[700],
    marginBottom: spacing.xs,
  },
  navigationSection: {
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navButton: {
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
  navButtonText: {
    ...typography.button,
  },
  secondaryNavButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.dark,
  },
});

export default ContactScreen;
