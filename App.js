import React, { useEffect, useState } from 'react';

import {
  StyleSheet,
  View,
  ImageBackground,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import Home from './src/Screen/Home';

import Fondo from './src/Media/Ben10/Omnitrix_pri.gif';

export default function App() {

  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setCargando(false);
    }, 3000);

    return () => clearTimeout(temporizador);
  }, []);

  if (cargando) {
    return (
      <View style={styles.container}>
        <ImageBackground
          source={Fondo}
          resizeMode="cover"
          style={styles.fondo}
        />

        <StatusBar style="light" />
      </View>
    );
  }

  return (
    <>
      <Home />
      <StatusBar style="dark" />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  fondo: {
    width: '100%',
    height: '100%',
  },
});