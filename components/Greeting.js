import React from 'react';
import { Text } from 'react-native';

export default function Greeting({ name = 'equipo' }) {
  return <Text style={{ fontSize: 20 }}>Hola, {name}! 👋</Text>;
}


