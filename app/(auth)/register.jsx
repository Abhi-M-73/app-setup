import {
    View,
    Text,
    ImageBackground,
    Dimensions,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { Link, useRouter } from "expo-router";
import { ChevronLeft, Lock, Mail, User } from "lucide-react-native";
import MyInput from "../../components/ui/MyInput";
import MyButton from "../../components/ui/MyButton";
const { width, height } = Dimensions.get("window");

export default function RegisterScreen() {
    const router = useRouter();

    return (
        <ImageBackground
            source={{
                uri: "https://i.pinimg.com/1200x/f2/5d/c1/f25dc1b49d4e41b98c16ba825099583b.jpg",
            }}
            resizeMode="cover"
            className="flex-1"
        >
            <ScrollView
                bounces={false}
                showsVerticalScrollIndicator={false}
                className="flex-1 justify-end"
            >
                <View style={{ height: height * 0.3 }} className="w-full relative">
                    <TouchableOpacity
                        onPress={() => router.navigate("/")}
                        className="absolute -top-2 left-5 w-9 h-9 rounded-full bg-white/30 flex items-center justify-center"
                    >
                        <ChevronLeft color="white" />
                    </TouchableOpacity>

                    <View className="absolute -bottom-0">
                        <Svg height="100" width={width} viewBox={`0 0 ${width} 100`}>
                            <Path
                                d={`M0,40 C${width * 0.4},140 ${width * 0.7},-20 ${width},60 L${width},140 L0,140 Z`}
                                fill="rgba(255,255,255,0.20)"
                            />
                        </Svg>
                    </View>
                </View>

                <View className="px-8 py-2 bg-white/20">
                    <Text className="text-3xl font-bold text-white text-center">
                        Register
                    </Text>

                    <Text className="text-sm text-gray-200 text-center mb-6">
                        Create your new account
                    </Text>

                    <MyInput label="Full Name" placeholder="Full Name" iconName={User} />
                    <MyInput label="Email" placeholder="user@mail.com" iconName={Mail} />
                    <MyInput
                        label="Password"
                        placeholder="••••••••"
                        secureTextEntry
                        iconName={Lock}
                    />

                    <MyButton title="Sign Up" />

                    <Text className="text-center mt-6 text-gray-300">
                        Already have an account?{" "}
                        <Link href="/login" className="text-white font-bold">
                            Login
                        </Link>
                    </Text>
                </View>
            </ScrollView>
        </ImageBackground>
    );
}
