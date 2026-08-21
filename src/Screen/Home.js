import React from 'react';

import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';

import Header from '../Components/Header';
import Tarjetas from '../Components/Tarjetas';
import Mapa from '../Components/Mapa';
import Contacto from './Contacto';

const Home = () => {

  const [pagina, setPagina] = React.useState('Home');

  const navegar = (destino) => {
    setPagina(destino);
  };

  const renderContenido = () => {

    if (pagina === 'Contactos') {
      return <Contacto />;
    }

    if (pagina === 'Nosotros') {
      return (
        <ScrollView contentContainerStyle={styles.container}>

          <Text style={styles.tituloPagina}>
            Ben 10
          </Text>

          <Text style={styles.texto}>
            Ben Tennyson es un joven que encuentra el
            Omnitrix, un dispositivo capaz de transformarlo
            en diferentes especies alienígenas.
          </Text>

          <Text style={styles.subtituloPagina}>
            El Omnitrix
          </Text>

          <Text style={styles.texto}>
            El Omnitrix permite acceder a distintas formas
            alienígenas, cada una con habilidades y
            características diferentes.
          </Text>

        </ScrollView>
      );
    }

    if (pagina === 'Productos') {
      return (
        <ScrollView contentContainerStyle={styles.container}>

          <Text style={styles.tituloPagina}>
            Alienígenas
          </Text>

          <Text style={styles.texto}>
            Algunos de los alienígenas más conocidos de Ben 10.
          </Text>

          <Tarjetas />

        </ScrollView>
      );
    }

    return (
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.hero}>

          <View style={styles.omnitrix}>
            <Text style={styles.omnitrixText}>
              10
            </Text>
          </View>

          <Text style={styles.heroTitulo}>
            Universo Ben 10
          </Text>

          <Text style={styles.heroTexto}>
            Conocé a Ben Tennyson, el Omnitrix y
            algunos de sus alienígenas más importantes.
          </Text>

        </View>

        <View style={styles.section}>

          <Text style={styles.sectionTitulo}>
            ¿Quién es Ben 10?
          </Text>

          <View style={styles.informacionCard}>

            <View style={styles.imagenInformacionContainer}>
              <Image
                source={require('../Media/Ben10/Ben10.jpg')}
                resizeMode="contain"
                style={styles.imagenInformacion}
              />
            </View>

            <Text style={styles.textoInformacion}>
              Ben Tennyson es un joven que encuentra el Omnitrix,
              un dispositivo alienígena que le permite transformarse
              en diferentes especies extraterrestres.
            </Text>

            <Text style={styles.textoInformacion}>
              A lo largo de sus aventuras, Ben conoce nuevos
              planetas, alienígenas y enemigos. Cada transformación
              posee habilidades diferentes que debe aprender a utilizar.
            </Text>

            <Text style={styles.textoInformacion}>
              Con el tiempo, Ben comprende que tener el poder del
              Omnitrix también significa tener la responsabilidad
              de proteger a los demás.
            </Text>

          </View>

        </View>


        <View style={styles.section}>

          <Text style={styles.sectionTitulo}>
            El Omnitrix
          </Text>

          <View style={styles.informacionCard}>

            <View style={styles.imagenInformacionContainer}>
              <Image
                source={require('../Media/Ben10/omnitrix.jpg')}
                resizeMode="contain"
                style={styles.imagenInformacion}
              />
            </View>

            <Text style={styles.textoInformacion}>
              El Omnitrix es un dispositivo creado por Azmuth,
              uno de los seres más inteligentes de la galaxia.
              Su función permite que su usuario adopte diferentes
              formas alienígenas.
            </Text>

            <Text style={styles.textoInformacion}>
              Cada transformación tiene habilidades, características
              y debilidades diferentes. Por eso, Ben debe elegir
              cuidadosamente qué alienígena utilizar en cada situación.
            </Text>

            <Text style={styles.textoInformacion}>
              El dispositivo es uno de los elementos principales
              del universo de Ben 10 y permite acceder a numerosas
              especies alienígenas.
            </Text>

          </View>

        </View>

        <View style={styles.section}>

          <Text style={styles.sectionTitulo}>
            Alienígenas destacados
          </Text>

          <Tarjetas />

        </View>

        <View style={styles.section}>

          <Text style={styles.sectionTitulo}>
            Ubicación
          </Text>

          <Text style={styles.texto}>
            Mapa de referencia de nuestra página.
          </Text>

          <Mapa />

        </View>

        <View style={styles.footer}>

          <Text style={styles.footerTitulo}>
            Universo Ben 10
          </Text>

          <Text style={styles.footerTexto}>
            Información sobre Ben y sus alienígenas.
          </Text>

          <Text style={styles.footerCopyright}>
            © 2026 Universo Ben 10
          </Text>

        </View>

      </ScrollView>
    );
  };

  return (
    <View style={styles.main}>

      <Header navigation={navegar} />

      {renderContenido()}

    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: '#eeeeee',
  },

  container: {
    padding: 20,
    paddingBottom: 40,
  },

  hero: {
    backgroundColor: '#151515',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginBottom: 25,
  },

  omnitrix: {
    width: 80,
    height: 80,
    borderRadius: 40,

    backgroundColor: '#72b52b',

    borderWidth: 7,
    borderColor: '#292929',

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 15,
  },

  omnitrixText: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#111',
  },

  heroTitulo: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  heroTexto: {
    color: '#cccccc',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 10,
  },

  section: {
    marginBottom: 25,
  },

  sectionTitulo: {
    color: '#182b16',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  tituloPagina: {
    color: '#182b16',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  subtituloPagina: {
    color: '#5a7d32',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 8,
  },

  texto: {
    color: '#555',
    fontSize: 15,
    lineHeight: 22,
  },

  footer: {
    backgroundColor: '#151515',
    marginHorizontal: -20,
    marginBottom: -40,
    padding: 30,
    alignItems: 'center',
  },

  footerTitulo: {
    color: '#72b52b',
    fontSize: 23,
    fontWeight: 'bold',
  },

  footerTexto: {
    color: '#cccccc',
    marginTop: 8,
    textAlign: 'center',
  },

  footerCopyright: {
    color: '#777',
    marginTop: 20,
    fontSize: 12,
  },

  informacionCard: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 18,
    marginTop: 10,

    elevation: 4,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },

  imagenInformacionContainer: {
    width: '100%',
    height: 200,
    backgroundColor: '#1b1b1b',
    borderRadius: 10,

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 18,
    overflow: 'hidden',
  },

  imagenInformacion: {
    width: '90%',
    height: '90%',
  },

  textoImagen: {
    color: '#777',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  textoInformacion: {
    width: '100%',
    color: '#555',
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 15,
    textAlign: 'left',
  },
});