import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { colors, sizes } from "../../utils";
import { useEffect, useState } from "react";
import {SafeAreaView} from 'react-native-safe-area-context';

export default function Login() {
    const [email, setEmail] = useState<string | undefined>(undefined);
    const [password, setPassword] = useState<string | undefined>(undefined);
    const [error, setError] = useState<string | undefined>(undefined);
    const [isEnabled, setIsEnabled] = useState<boolean>(true);
    const [showPassword, setShowPassword] = useState<boolean>(false);

    const handleLogin = () => {
        if(!password || !email) {
            setError("Deben completar ambos campos");
            return;
        }

        console.log(password);
        console.log(email);
    }

    useEffect(() => {
        setIsEnabled(email !== undefined && password !== undefined);
    }, [email, password])

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Bienvenido</Text>
            <TextInput
                keyboardType={"email-address"}
                style={styles.input}
                placeholder="email"
                value={email}
                onChangeText={setEmail}
            />
            <View style={styles.passContainer}>
                <TextInput
                    secureTextEntry={!showPassword}
                    style={styles.input}
                    placeholder="contraseña"
                    value={password}
                    onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Text>{showPassword ? 'Ocultar' : 'Mostrar'}</Text>
                </TouchableOpacity>
            </View>
            {error && <Text style={styles.error}>{error}</Text>}
            <Pressable onPress={handleLogin} disabled={!isEnabled}>
                <Text style={isEnabled ? styles.login : styles.loginDisabled}>Iniciar Sesión</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.backgroundColor,
    },
    titulo: {
        fontSize: sizes.fontSize,
        fontWeight: 'bold',
        color: 'black',
    },
    input: {
        height: 50,
        marginTop: 16,
        borderBottomWidth: 1,
        borderColor: 'gray',
        minWidth: 300,
    },
    passContainer: {
        flexDirection: 'row', 
        alignItems: 'center',
    },
    login: {
        marginTop: 16,
        fontSize: 18,
        color: colors.buttonColor,
    },
    loginDisabled: {
        marginTop: 16,
        fontSize: 18,
        color: 'gray',
    },
    error: {
        color: 'red',
        fontSize: 10,
    }
});