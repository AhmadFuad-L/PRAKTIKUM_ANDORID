import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

const ProfileImage = require('../assets/images/snappy.png');

export default function Profil() {
    return (
        <View style={styles.profil}>
            <Image source={ProfileImage} style={styles.gambarProfil} />
                    <View style={styles.teksContainer}>
                        <Text style={styles.teksTebal}>Ahmad Fuad Husaini</Text>
                        <Text>ahmadfuadcihuy@gmail.com</Text>
                        <Text>+62777888839393</Text>
                    </View>
                </View>
    );
}

const styles = StyleSheet.create({
    gambarProfil: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginEnd: 12,
    },

    profil: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 6,
        height: 72,
    },

    teksTebal: {
        fontWeight: 'bold',
        fontSize: 16,
    },

    teksContainer: {
        justifyContent: 'center',
        flex: 1,
        height: "100%"
    }
})

