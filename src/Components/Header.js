import React, { useState } from 'react';

import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Modal,
  Pressable,
  ScrollView,
} from 'react-native';

const Header = ({ navigation }) => {
  const [menuVisible, setMenuVisible] = useState(false);

  const irA = (pagina) => {
    setMenuVisible(false);

    if (navigation) {
      navigation(pagina);
    }
  };

  return (
    <>
      <View style={styles.header}>

        <View style={styles.logoContainer}>

          <View style={styles.omnitrix}>
            <Text style={styles.omnitrixText}>
              10
            </Text>
          </View>

          <View>
            <Text style={styles.titulo}>
              Universo Ben 10
            </Text>

            <Text style={styles.subtitulo}>
              Personajes y alienígenas
            </Text>
          </View>

        </View>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setMenuVisible(true)}
        >
          <Text style={styles.menuIcon}>
            ☰
          </Text>
        </TouchableOpacity>

      </View>

      <Modal
        visible={menuVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setMenuVisible(false)}
      >

        <View style={styles.modalContainer}>

          <Pressable
            style={styles.overlay}
            onPress={() => setMenuVisible(false)}
          />

          <View style={styles.drawer}>

            <View style={styles.drawerHeader}>

              <View style={styles.omnitrixBig}>
                <Text style={styles.omnitrixBigText}>
                  10
                </Text>
              </View>

              <Text style={styles.drawerTitle}>
                Universo Ben 10
              </Text>

            </View>

            <ScrollView>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => irA('Home')}
              >
                <Text style={styles.menuItemText}>
                  🏠  Inicio
                </Text>
              </TouchableOpacity>


              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => irA('Productos')}
              >
                <Text style={styles.menuItemText}>
                  👽  Alienígenas
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => irA('Contactos')}
              >
                <Text style={styles.menuItemText}>
                  ✉  Contacto
                </Text>
              </TouchableOpacity>

            </ScrollView>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setMenuVisible(false)}
            >
              <Text style={styles.closeText}>
                Cerrar menú
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </Modal>
    </>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    minHeight: 75,
    paddingHorizontal: 15,
    paddingVertical: 10,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    backgroundColor: '#151515',

    elevation: 6,
  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  omnitrix: {
    width: 48,
    height: 48,
    borderRadius: 24,

    backgroundColor: '#72b52b',

    borderWidth: 5,
    borderColor: '#222',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 10,
  },

  omnitrixText: {
    color: '#111',
    fontWeight: 'bold',
    fontSize: 16,
  },

  titulo: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: 'bold',
  },

  subtitulo: {
    color: '#8dcc42',
    fontSize: 11,
  },

  menuButton: {
    width: 45,
    height: 45,
    borderRadius: 10,

    backgroundColor: '#72b52b',

    justifyContent: 'center',
    alignItems: 'center',
  },

  menuIcon: {
    color: '#111',
    fontSize: 25,
    fontWeight: 'bold',
  },

  modalContainer: {
    flex: 1,
    flexDirection: 'row',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  drawer: {
    width: '78%',
    backgroundColor: '#151515',

    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 25,
  },

  drawerHeader: {
    alignItems: 'center',
    paddingBottom: 25,

    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },

  omnitrixBig: {
    width: 75,
    height: 75,
    borderRadius: 40,

    backgroundColor: '#72b52b',

    borderWidth: 7,
    borderColor: '#292929',

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 10,
  },

  omnitrixBigText: {
    color: '#111',
    fontSize: 25,
    fontWeight: 'bold',
  },

  drawerTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  menuItem: {
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#292929',
  },

  menuItemText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '600',
  },

  closeButton: {
    backgroundColor: '#72b52b',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },

  closeText: {
    color: '#111',
    fontWeight: 'bold',
  },
});