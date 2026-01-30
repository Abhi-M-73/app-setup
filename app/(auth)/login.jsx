import { View, Text, StyleSheet } from "react-native";
import MyInput from "../../components/ui/MyInput";
import MyButton from "../../components/ui/MyButton";
import { Link } from "expo-router";

export default function Login() {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Login</Text>
                <MyInput label="Email" />
                <MyInput label="Password" secureTextEntry />
                <MyButton title="Login" />
                <Text style={styles.footerText}>
                    Don’t have an account?{" "}
                    <Link href="/register" style={styles.linkText}>Register</Link>
                </Text>
                <Text style={styles.footerText}>
                    Don’t have an account?{" "}
                    <Link href="/" style={styles.linkText}>Home</Link>
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f7fb",
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
    },

    card: {
        width: "100%",
        maxWidth: 400,
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 5,
    },

    title: {
        fontSize: 26,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 6,
        color: "#1f2937",
    },

    subtitle: {
        fontSize: 14,
        textAlign: "center",
        marginBottom: 24,
        color: "#6b7280",
    },

    footerText: {
        marginTop: 16,
        textAlign: "center",
        fontSize: 14,
        color: "#6b7280",
    },

    linkText: {
        color: "#2563eb",
        fontWeight: "600",
    },
});
