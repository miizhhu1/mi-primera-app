import { StyleSheet, Text, View, Image, ImageSourcePropType } from "react-native"

interface ProfileCardProps {
    nombre: string;
    cargo: string;
    imagen: ImageSourcePropType;
}


export default function ProfileCard(props: ProfileCardProps) {

    const { nombre, cargo, imagen } = props

    return (
        <View style={styles.card}>
            <Image
                style={styles.profileImage}
                source={imagen}
            />
            <Text style={styles.title}>{nombre}</Text>
            <Text style={styles.subtitle} > {cargo} </Text>
        </View>
    )
}


const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        padding: 18,
        marginHorizontal: 16,
        marginVertical: 10,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',

        elevation: 4,
        shadowColor: '#0F172A',
        shadowOffset: {
            width: 0,
            height: 3
        },
        shadowOpacity: 0.12,
        shadowRadius: 8,

        borderWidth: 1,
        borderColor: '#E2E8F0'
    },

    profileImage: {
        width: 110,
        height: 110,
        borderRadius: 55,
        marginBottom: 14,
        borderWidth: 3,
        borderColor: '#DBEAFE'
    },

    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#0F172A',
        marginBottom: 6,
        textAlign: 'center'
    },

    subtitle: {
        fontSize: 15,
        color: '#64748B',
        fontWeight: '500',
        marginTop: 4,
        textAlign: 'center'
    }
});
