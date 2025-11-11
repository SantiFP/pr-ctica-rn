import LoginScreen from "@/app/pages/LoginScreen";
import RegisterScreen from "@/app/pages/RegisterScreen";
import Info from "@/src/modals/info";
import { useState } from "react";
import { Button, StyleSheet, View } from "react-native";

export default function HomeTab() {
  const [modalIsVisible, setModalIsVisible] = useState(false);
  const [showLogin, setShowLogin] = useState(true); // controla si se muestra login o registro

  return (
    <View style={styles.container}>
      {showLogin ? (
        <LoginScreen onSwitchToRegister={() => setShowLogin(false)} />
      ) : (
        <RegisterScreen onSwitchToLogin={() => setShowLogin(true)} />
      )}

      <Button
        title="Abrir modal"
        onPress={() => setModalIsVisible(true)}
      />

      {modalIsVisible && (
        <Info setModalIsVisible={setModalIsVisible} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18 },
});
