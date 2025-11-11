import React, { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

// 👇 Tipo correcto para las props
interface InfoProps {
  setModalIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Info({ setModalIsVisible }: ((InfoProps))) {
  const [visible, setVisible] = useState(true);

  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={visible}
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalView}>
            <Text style={styles.title}>Este es un modal 🎉</Text>
            <Text style={styles.text}>
              Sin expo-router, sin complicaciones.
            </Text>

            <Pressable
              style={styles.button}
              onPress={() => setModalIsVisible(false)}
            >
              <Text style={styles.buttonText}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalView: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    elevation: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#0a2c5a",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
});
