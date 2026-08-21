import React from 'react';

import {
    StyleSheet,
    Text,
    View,
    Image,
    TouchableOpacity,
} from 'react-native';

const alienigenas = [
    {
        id: 1,
        nombre: 'Cuatro Brazos',
        tipo: 'Tetramand',
        descripcion:
            'Alienígena con gran fuerza física, cuatro brazos y una gran resistencia.',
        imagen: require('../Media/Alienigenas/cuatrobrazos.jpg'),
    },

    {
        id: 2,
        nombre: 'XLR8',
        tipo: 'Kineceleran',
        descripcion:
            'Alienígena extremadamente veloz capaz de correr a gran velocidad.',
        imagen: require('../Media/Alienigenas/xlr8.jpg'),
    },

    {
        id: 3,
        nombre: 'Diamante',
        tipo: 'Petrosapien',
        descripcion:
            'Puede crear y controlar estructuras de cristal extremadamente resistentes.',
        imagen: require('../Media/Alienigenas/diamante.jpg'),
    },
];

const Tarjetas = () => {
    return (
        <View style={styles.container}>
            {alienigenas.map((alien) => (
                <View style={styles.card} key={alien.id}>

                    <View style={styles.imagenContainer}>
                        <Image
                            source={alien.imagen}
                            resizeMode="contain"
                            style={styles.imagen}
                        />
                    </View>

                    <View style={styles.info}>

                        <Text style={styles.nombre}>
                            {alien.nombre}
                        </Text>

                        <Text style={styles.tipo}>
                            Especie: {alien.tipo}
                        </Text>

                        <Text style={styles.descripcion}>
                            {alien.descripcion}
                        </Text>

                        <TouchableOpacity style={styles.boton}>
                            <Text style={styles.botonTexto}>
                                Ver información
                            </Text>
                        </TouchableOpacity>

                    </View>

                </View>
            ))}
        </View>
    );
};

export default Tarjetas;

const styles = StyleSheet.create({
    container: {
        marginTop: 15,
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 15,
        overflow: 'hidden',
        marginBottom: 20,

        elevation: 5,

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },

    imagenContainer: {
        width: '100%',
        height: 210,
        backgroundColor: '#1b1b1b',
        justifyContent: 'center',
        alignItems: 'center',
    },

    imagen: {
        width: '90%',
        height: '90%',
    },

    info: {
        padding: 15,
    },

    nombre: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#182b16',
        marginBottom: 5,
    },

    tipo: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#5a7d32',
        marginBottom: 10,
    },

    descripcion: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
        marginBottom: 15,
    },

    boton: {
        backgroundColor: '#6fae2a',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },

    botonTexto: {
        color: '#ffffff',
        fontWeight: 'bold',
    },
});