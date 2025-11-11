import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function DetailsScreen() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Pantalla de Detalle</Text>
      <Button title="Volver" onPress={() => router.back()} />
    </View>
  );
}
