import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: "#0a2c5a" },
        headerTintColor: "#fff",
        drawerActiveTintColor: "tomato",
      }}
    >
      <Drawer.Screen
        name="index"
        options={{ title: "Inicio" }}
      />
      <Drawer.Screen
        name="(tabs)"
        options={{ title: "Secciones (Tabs)" }}
      />
    </Drawer>
  );
}
