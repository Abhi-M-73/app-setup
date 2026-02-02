import { View, Text, StyleSheet, ImageBackground, Dimensions, TouchableOpacity, ScrollView } from "react-native";
import Svg, { Path } from "react-native-svg";
import MyInput from "../../components/ui/MyInput";
import MyButton from "../../components/ui/MyButton";
import { Link, useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function RegisterScreen() {
    const router = useRouter();

    return (
        <View style={{ flex: 1, backgroundColor: "white" }}>
            <ScrollView bounces={false} showsVerticalScrollIndicator={false}>

                {/* Top Section: Background Image + Wave */}
                <View style={styles.headerContainer}>
                    <ImageBackground
                        source={{ uri: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc' }}
                        style={styles.image}
                    >
                        <TouchableOpacity style={styles.backButton} onPress={() => router.navigate("/")}>
                            <Text style={{ color: '#fff', fontSize: 24 }}>‹</Text>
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
                <View style={styles.formContent}>
                    <Text style={styles.title}>Register</Text>
                    <Text style={styles.subtitle}>Create your new account</Text>

                    {/* Input Fields with Greenish Tint (Optional: Adjust in MyInput) */}
                    <MyInput label="Full Name" placeholder="Full Name" />
                    <MyInput label="Email" placeholder="user@mail.com" />
                    <MyInput label="Password" placeholder="••••••••" secureTextEntry />

                    <View style={styles.row}>
                        <Text style={styles.smallText}>✓ Remember Me</Text>
                        <Text style={styles.smallText}>Forgot Password?</Text>
                    </View>

                    <MyButton title="Sign Up" />

                    <Text style={styles.footerText}>
                        Already have an account? <Link href="/login" style={styles.link}>Sign up</Link>
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        height: height * 0.3,
        width: width
    },
    image: {
        flex: 1
    },
    svgWrapper: {
        position: 'absolute',
        bottom: -5,
        width: width
    },
    formContent: {
        paddingHorizontal: 30,
        paddingBottom: 40
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#2D4B37",
        textAlign: "center"
    },
    subtitle: {
        fontSize: 14,
        color: "#888",
        textAlign: "center",
        marginBottom: 25
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20
    },
    smallText: {
        color: '#bbb',
        fontSize: 12
    },
    dividerSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#eee'
    },
    orText: {
        marginHorizontal: 10,
        color: '#aaa',
        fontSize: 12
    },

    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20
    },
    socialIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: '#eee',
        justifyContent: 'center',
        alignItems: 'center'
    },
    footerText: {
        textAlign: 'center',
        marginTop: 30,
        color: '#888'
    },
    link: {
        color: '#4A7057',
        fontWeight: 'bold'
    },
    backButton: {
        marginTop: 50,
        marginLeft: 20,
        width: 35,
        height: 35,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center'
    }
});