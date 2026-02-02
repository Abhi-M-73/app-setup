import { Link } from "expo-router";
import { Text, View, ImageBackground, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <ImageBackground
      // source={require("../assets/images/background.png")} // Ensure you save the bg image here
      source={{ uri: 'https://i.pinimg.com/736x/70/39/f1/7039f1dbb0d70d14ac1fa6b234aa5913.jpg' }}
      className="flex-1"
      resizeMode="cover"
    >
      <SafeAreaView className="flex-1">
        {/* Main Content Container */}
        <View className="flex-1 items-center justify-center px-10">
          <Text className="text-4xl font-bold text-white text-center">
            Welcome Back!
          </Text>
          <Text className="text-lg text-white/80 text-center mt-4 leading-6">
            Enter personal details to your employee account
          </Text>
        </View>

        {/* Bottom Navigation Toggle */}
        <View className="flex-row items-center justify-center pb-10">
          <View className="flex-row bg-slate-900/40 rounded-full p-1 w-80 overflow-hidden">
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity className="flex-1 py-4 items-center">
                <Text className="text-white font-semibold">Sign in</Text>
              </TouchableOpacity>
            </Link>

            <Link href="/(auth)/register" asChild>
              <TouchableOpacity className="flex-1 py-4 items-center bg-white rounded-full shadow-lg">
                <Text className="text-blue-600 font-bold">Sign up</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}