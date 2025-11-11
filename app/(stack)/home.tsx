import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Pantalla de Inicio</Text>
      <Button title="Ir a Detalle" onPress={() => router.push("/(stack)/details")} />
    </View>
  );
}
