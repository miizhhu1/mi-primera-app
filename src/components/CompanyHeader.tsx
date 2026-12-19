import { StyleSheet, Text, View, TextInput, Image } from "react-native";

export default function CompanyHeader() {
    return (
        <View style={styles.container}>

            <Image
                source={require("../assets/images/logo.png")}
                style={styles.logo}
            />

            <Text style={styles.slogan}>
                Protegemos tu mundo digital
            </Text>

            <Text style={styles.title}>
                CyberSecure
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#deddddf9',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    logo: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 10,
    },
    slogan: {
        marginTop: 16,
        fontSize: 18,
        fontWeight: 'bold',
        color: '#424242',
        textAlign: 'center',
        letterSpacing: 0.5,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 15,
    }
});