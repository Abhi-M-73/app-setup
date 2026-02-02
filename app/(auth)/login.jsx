import { View, Text, StyleSheet, ImageBackground, Dimensions, TouchableOpacity, ScrollView } from "react-native";
import Svg, { Path } from "react-native-svg";
import MyInput from "../../components/ui/MyInput";
import MyButton from "../../components/ui/MyButton";
import { Link, useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function LoginScreen() {
    const router = useRouter();

    return (
        <ScrollView style={styles.container} bounces={false} showsVerticalScrollIndicator={false}>
            {/* Header Image Section */}
            <View style={styles.headerContainer}>
                <ImageBackground
                    source={{ uri: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc' }}
                    style={styles.image}
                >
                    {/* Back Button */}
                    <TouchableOpacity style={styles.backButton} onPress={() => router.navigate("/")}>
                        <Text style={{ color: '#fff', fontSize: 18 }}>‹</Text>
                    </TouchableOpacity>
                </ImageBackground>

                {/* SVG Wave Shape */}
                <View style={styles.svgWrapper}>
                    <Svg height="120" width={width} viewBox={`0 0 ${width} 120`}>
                        <Path
                            // Yeh path ek smooth "S" curve banata hai
                            d={`M0,40 C${width * 0.4},140 ${width * 0.7},-20 ${width},60 L${width},120 L0,120 Z`}
                            fill="white"
                        />
                    </Svg>
                </View>
            </View>

            {/* Form Content */}
            <View style={styles.content}>
                <Text style={styles.title}>Welcome Back</Text>
                <Text style={styles.subtitle}>Login to your account</Text>

                <MyInput label="Full Name" placeholder="Full Name" />
                <MyInput label="Password" placeholder="••••••••" secureTextEntry />

                <View style={styles.row}>
                    <Text style={styles.smallText}>✓ Remember Me</Text>
                    <Text style={styles.smallText}>Forgot Password?</Text>
                </View>

                <MyButton title="Login" />

                <Text style={styles.footerText}>
                    Don't have an account? <Link href="/register" style={styles.link}>Sign up</Link>
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "white" },
    headerContainer: { height: height * 0.35, width: width },
    image: { flex: 1, width: width },

    svgWrapper: { position: 'absolute', bottom: -5, width: width },
    svgCurve: {
        bottom: -1, // gap fix
    },

    content: {
        paddingHorizontal: 30,
        marginTop: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#2D4B37",
        textAlign: "center",
    },
    subtitle: {
        fontSize: 14,
        color: "#aaa",
        textAlign: "center",
        marginBottom: 30,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 15,
    },
    smallText: { color: '#ccc', fontSize: 12 },
    footerText: { textAlign: 'center', marginTop: 20, color: '#888' },
    link: { color: '#4A7057', fontWeight: 'bold' },
    backButton: {
        marginTop: 50,
        marginLeft: 20,
        width: 35,
        height: 35,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    }
});