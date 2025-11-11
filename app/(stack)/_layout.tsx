import { Stack } from "expo-router";

export default function StackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#6200ee" },
        headerTintColor: "#fff",
        animation: "slide_from_right", // animación al navegar
      }}
    >
      <Stack.Screen
        name="home"
        options={{ title: "Inicio" }}
      />
      <Stack.Screen
        name="details"
        options={{ title: "Detalles" }}
      />
    </Stack>
  );
}
