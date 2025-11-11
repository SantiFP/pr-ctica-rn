import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

// 🔧 Configurar el handler actualizado (SDK 52+)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true, // 👈 Nuevo en SDK 52+
    shouldShowList: true,   // 👈 Nuevo en SDK 52+
  }),
});

export default function DrawerHome() {
  useEffect(() => {
    const requestPermission = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        console.log("⚠️ Permiso de notificaciones no concedido");
      } else {
        console.log("✅ Permiso de notificaciones concedido");
      }
    };

    requestPermission();
  }, []);

  const sendNotification = async () => {
    console.log("📩 Enviando notificación local...");
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "🔔 Notificación local",
        body: "Esto es una prueba desde DrawerHome",
        sound: true,
      },
      trigger: null, // null = inmediata
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Bienvenido al Drawer principal</Text>
      <Button title="Probar notificación" onPress={sendNotification} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, fontWeight: "500", marginBottom: 20 },
});
