import { AuthProvider } from "@/src/context/AuthContext";
import { UsersProvider } from "@/src/context/UserContext";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <AuthProvider>
        <UsersProvider>
          <StatusBar style="light" />

          <Stack>
            <Stack.Screen name="(drawer2)" options={{ headerShown: false }} />

            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
            <Stack.Screen name="(stack)" options={{ headerShown: false }} />
          </Stack>
        </UsersProvider>
      </AuthProvider>
    </>
  );
}
