import React, { useState } from 'react';

import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

const Contacto = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');

  const enviarMensaje = () => {
    if (!nombre || !email || !mensaje) {
      Alert.alert(
        'Campos incompletos',
        'Por favor completá todos los campos.'
      );
      return;
    }

    Alert.alert(
      'Mensaje enviado',
      'Gracias por comunicarte con Universo Ben 10.'
    );

    setNombre('');
    setEmail('');
    setMensaje('');
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >

      {/* ENCABEZADO */}

      <View style={styles.encabezado}>

        <View style={styles.omnitrix}>
          <Text style={styles.omnitrixTexto}>
            10
          </Text>
        </View>

        <Text style={styles.titulo}>
          Contactanos
        </Text>

        <Text style={styles.descripcion}>
          ¿Tenés alguna pregunta sobre Ben 10,
          el Omnitrix o sus alienígenas?
          Escribinos y dejá tu mensaje.
        </Text>

      </View>


      {/* FORMULARIO */}

      <View style={styles.card}>

        <Text style={styles.cardTitulo}>
          Enviá tu mensaje
        </Text>

        <Text style={styles.label}>
          Nombre
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Ingresá tu nombre"
          placeholderTextColor="#888"
          value={nombre}
          onChangeText={setNombre}
        />


        <Text style={styles.label}>
          Correo electrónico
        </Text>

        <TextInput
          style={styles.input}
          placeholder="ejemplo@gmail.com"
          placeholderTextColor="#888"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />


        <Text style={styles.label}>
          Mensaje
        </Text>

        <TextInput
          style={[styles.input, styles.mensaje]}
          placeholder="Escribí tu consulta..."
          placeholderTextColor="#888"
          value={mensaje}
          onChangeText={setMensaje}
          multiline
          numberOfLines={5}
          textAlignVertical="top"
        />


        <TouchableOpacity
          style={styles.boton}
          onPress={enviarMensaje}
          activeOpacity={0.8}
        >

          <Text style={styles.botonTexto}>
            ENVIAR MENSAJE
          </Text>

        </TouchableOpacity>

      </View>


      {/* INFORMACIÓN */}

      <View style={styles.infoCard}>

        <Text style={styles.infoTitulo}>
          Universo Ben 10
        </Text>

        <Text style={styles.infoSubtitulo}>
          Información de contacto
        </Text>

        <View style={styles.linea} />

        <Text style={styles.infoTexto}>
          📍 Buenos Aires, Argentina
        </Text>

        <Text style={styles.infoTexto}>
          📞 +54 11 1234-5678
        </Text>

        <Text style={styles.infoTexto}>
          ✉ contacto@universoben10.com
        </Text>

      </View>


      {/* FRASE FINAL */}

      <View style={styles.final}>

        <Text style={styles.finalTexto}>
          "Con grandes poderes viene una
          gran responsabilidad."
        </Text>

        <Text style={styles.finalMarca}>
          UNIVERSO BEN 10
        </Text>

      </View>

    </ScrollView>
  );
};

export default Contacto;


const styles = StyleSheet.create({

  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#eeeeee',
  },


  /* ENCABEZADO */

  encabezado: {
    backgroundColor: '#151515',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,

    borderWidth: 2,
    borderColor: '#72b52b',
  },

  omnitrix: {
    width: 70,
    height: 70,
    borderRadius: 35,

    backgroundColor: '#72b52b',

    borderWidth: 6,
    borderColor: '#303030',

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 15,
  },

  omnitrixTexto: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#111',
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#72b52b',
    textAlign: 'center',
    marginBottom: 10,
  },

  descripcion: {
    fontSize: 15,
    color: '#cccccc',
    lineHeight: 22,
    textAlign: 'center',
  },


  /* FORMULARIO */

  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,

    borderWidth: 1,
    borderColor: '#d6d6d6',

    elevation: 5,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.12,
    shadowRadius: 4,
  },

  cardTitulo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#182b16',
    marginBottom: 10,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#182b16',

    marginBottom: 7,
    marginTop: 12,
  },

  input: {
    borderWidth: 2,
    borderColor: '#d5d5d5',

    borderRadius: 10,

    padding: 12,

    fontSize: 15,

    backgroundColor: '#fafafa',

    color: '#222',
  },

  mensaje: {
    minHeight: 120,
    textAlignVertical: 'top',
  },


  /* BOTÓN */

  boton: {
    backgroundColor: '#72b52b',

    padding: 15,

    borderRadius: 10,

    alignItems: 'center',

    marginTop: 20,

    borderWidth: 2,
    borderColor: '#4d801b',

    elevation: 3,
  },

  botonTexto: {
    color: '#111',
    fontSize: 16,
    fontWeight: 'bold',
  },


  /* INFORMACIÓN */

  infoCard: {
    backgroundColor: '#151515',

    padding: 20,

    borderRadius: 15,

    marginTop: 20,

    borderWidth: 2,
    borderColor: '#72b52b',
  },

  infoTitulo: {
    color: '#72b52b',
    fontSize: 22,
    fontWeight: 'bold',
  },

  infoSubtitulo: {
    color: '#ffffff',
    fontSize: 15,
    marginTop: 5,
  },

  linea: {
    height: 2,
    backgroundColor: '#72b52b',
    marginVertical: 15,
  },

  infoTexto: {
    color: '#dddddd',
    fontSize: 15,
    marginBottom: 12,
  },


  /* FINAL */

  final: {
    alignItems: 'center',
    paddingVertical: 25,
  },

  finalTexto: {
    color: '#666',
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 21,
  },

  finalMarca: {
    color: '#72b52b',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 10,
  },

});