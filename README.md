# React Native Colab

[![React Native](https://img.shields.io/badge/React%20Native-0.79.5-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-53.0.20-black.svg)](https://expo.dev/)
[![Git](https://img.shields.io/badge/Git-Collaborative-green.svg)](https://git-scm.com/)

## 📋 Tabla de Contenidos

- [Descripción](#descripción)
- [Instalación](#instalación)
- [Uso](#uso)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Aportes de cada integrante](#aportes-de-cada-integrante)
- [Code Reviews realizados](#code-reviews-realizados)
- [Reflexiones](#reflexiones)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Contribución](#contribución)
- [Licencia](#licencia)

## 📖 Descripción

Este proyecto es una aplicación móvil desarrollada en React Native con Expo que demuestra el trabajo colaborativo utilizando Git y GitHub. La aplicación incluye múltiples componentes y funcionalidades desarrolladas por diferentes integrantes del equipo.

### Características principales:
- 🏠 Pantalla de inicio con navegación
- 👤 Pantalla de perfil de usuario
- 📝 Formulario de contacto
- 🔢 Componente contador interactivo
- 🎨 Diseño moderno y responsive
- 🔄 Gestión de estado con React Hooks

## 🚀 Instalación

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn
- Expo CLI
- Git

### Pasos de instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repo>
cd react-native-colab
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar el proyecto**
```bash
npm start
```

4. **Ejecutar en dispositivo/emulador**
```bash
# Para Android
npm run android

# Para iOS
npm run ios

# Para web
npm run web
```

## 💻 Uso

Una vez iniciada la aplicación, podrás navegar entre las diferentes pantallas:

- **Home**: Pantalla principal con información general
- **Perfil**: Información del usuario y configuración
- **Contacto**: Formulario para enviar mensajes
- **Contador**: Componente interactivo de ejemplo

## 📁 Estructura del Proyecto

```
react-native-colab/
├── assets/                 # Imágenes y recursos
├── components/             # Componentes reutilizables
│   ├── Greeting.js        # Componente de saludo
│   ├── Counter.js         # Componente contador
│   ├── ProfileCard.js     # Tarjeta de perfil
│   └── ContactForm.js     # Formulario de contacto
├── screens/               # Pantallas de la aplicación
│   ├── HomeScreen.js      # Pantalla principal
│   ├── ProfileScreen.js   # Pantalla de perfil
│   └── ContactScreen.js   # Pantalla de contacto
├── navigation/            # Configuración de navegación
│   └── AppNavigator.js    # Navegador principal
├── styles/               # Estilos globales
│   └── globalStyles.js   # Estilos compartidos
├── App.js                # Componente principal
├── package.json          # Dependencias del proyecto
└── README.md            # Documentación
```

## 👥 Aportes de cada integrante

### Participante A
- Navegación general (`react-navigation`)
- Pantalla Home
- Configuración inicial del proyecto
- Gestión del repositorio principal

### Participante B
- Componentes reutilizables (Greeting, Counter)
- Pantalla de perfil
- Estilos y diseño de componentes
- Implementación de React Hooks

### Participante C
- Lógica del formulario de contacto
- Estilos globales y temas
- Validación de formularios
- Integración de componentes

## 🔍 Code Reviews realizados

- **A** revisó el PR de **B** en la rama `feature/perfil`
- **B** revisó el PR de **C** en la rama `feature/formulario`
- **C** revisó el PR de **A** en la rama `feature/home`

Cada integrante realizó al menos una revisión de código a otro miembro del equipo.

## 💭 Reflexiones

### Participante A
"Me gustó trabajar con navegación y configurar la estructura base del proyecto. Me costó entender los conflictos de merge al principio, pero con la práctica se volvió más claro. El trabajo en equipo fue muy enriquecedor."

### Participante B
"Aprendí a crear componentes reutilizables y a manejar el estado con React Hooks. Me resultó muy útil el trabajo en equipo y las revisiones de código. La comunicación constante fue clave para el éxito del proyecto."

### Participante C
"Desarrollar la lógica de formularios y estilos globales me ayudó a entender mejor React Native. Los code reviews me permitieron mejorar mi código y aprender de mis compañeros. El flujo de trabajo con Git fue muy educativo."

## 🛠 Tecnologías Utilizadas

- **React Native**: Framework para desarrollo móvil
- **Expo**: Plataforma de desarrollo y herramientas
- **React Navigation**: Navegación entre pantallas
- **React Hooks**: Gestión de estado y efectos
- **Git & GitHub**: Control de versiones y colaboración
- **JavaScript ES6+**: Lenguaje de programación

## 🤝 Contribución

Este proyecto fue desarrollado como ejercicio colaborativo. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Buenas prácticas implementadas:
- Trabajo en ramas separadas
- Pull Requests con descripción clara
- Code reviews obligatorios
- Resolución de conflictos colaborativa
- Commits descriptivos y frecuentes

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

**Desarrollado con ❤️ por el equipo colaborativo**
