import "../global.css";
import { Stack } from "expo-router";
import { Provider, useSelector } from "react-redux";
import store from "../store/store";

function AuthStack() {
  const { isLoggedIn } = useSelector((state) => state.auth);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AuthStack />
    </Provider>
  );
}
