import React from 'react';

import {
  StyleSheet,
  View,
  Platform,
} from 'react-native';

import { WebView } from 'react-native-webview';

const Mapa = () => {

  
  const urlMapa =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2917.348679333356!2d-58.46533662677725!3d-34.84081605591868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcd183c5f866ff%3A0x5e7ac230c436ad7b!2sEscuela%20De%20Educaci%C3%B3n%20Secundaria%20T%C3%A9cnica%20N%C2%BA1!5e0!3m2!1ses!2sar!4v1787282229629!5m2!1ses!2sar';

  
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <iframe
          src={urlMapa}
          style={styles.iframe}
          title="Ubicación"
          loading="lazy"
        />
      </View>
    );
  }

  
  const mapaHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />

        <style>
          html,
          body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
          }

          iframe {
            width: 100%;
            height: 100%;
            border: 0;
          }
        </style>
      </head>

      <body>
        <iframe
          src="${urlMapa}"
          loading="lazy"
          allowfullscreen>
        </iframe>
      </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        source={{ html: mapaHTML }}
        originWhitelist={['*']}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        style={styles.mapa}
      />
    </View>
  );
};

export default Mapa;

const styles = StyleSheet.create({

  container: {
    width: '100%',
    height: 250,

    borderRadius: 15,

    overflow: 'hidden',

    marginTop: 15,

    backgroundColor: '#ddd',
  },

  mapa: {
    flex: 1,
  },

  iframe: {
    width: '100%',
    height: '100%',
    border: '0',
  },

});