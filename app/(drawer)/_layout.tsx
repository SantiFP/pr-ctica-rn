import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: true,
        drawerActiveTintColor: 'tomato',
        drawerType: "slide",
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Inicio",
        }}
      />
      <Drawer.Screen
        name="users"
        options={{
          title: "Users",
        }}
      />
    </Drawer>
  );
}
