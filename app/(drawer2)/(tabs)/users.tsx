// src/app/users/index.tsx
import { useAuth } from "@/src/context/AuthContext";
import { useUsers } from "@/src/context/UserContext";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function UserList() {
  const { users } = useUsers();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  // 🔹 Mostrar modal si no hay usuario autenticado
  useFocusEffect(
    useCallback(() => {
      if (!authLoading && !user) {
        console.log("🔒 Usuario no logueado — mostrando modal");
        setShowModal(true);
      } else {
        setShowModal(false);
      }
    }, [authLoading, user])
  );

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (authLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <Modal
          visible={showModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>🔒 Acceso restringido</Text>
              <Text style={styles.modalText}>
                Tenés que iniciar sesión para ver la lista de usuarios.
              </Text>

              <Pressable
                style={styles.modalButton}
                onPress={() => {
                  setShowModal(false);
                  router.replace("/(drawer2)/(tabs)/home");
                }}
              >
                <Text style={styles.modalButtonText}>Ir al inicio de sesión</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </View>
    );
  }

  if (!users.length) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Buscar usuario..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
        placeholderTextColor="#999"
      />

      <FlatList
        data={filteredUsers}
        keyExtractor={(item, index) => item.id?.toString() ?? `local-${index}`}
        renderItem={({ item }) => {
          const avatarUrl =
            item.imageUri ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(
              item.name
            )}&background=random&size=128`;

          return (
            <TouchableOpacity
              style={styles.item}
              onPress={() => router.push(`/users/${item.id}`)}
            >
              <Image source={{ uri: avatarUrl }} style={styles.avatar} />
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.email}>{item.email}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No hay usuarios para mostrar.</Text>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/pages/addUser")}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  searchInput: {
    backgroundColor: "#f5f5f5",
    margin: 12,
    padding: 10,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },

  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: "600" },
  email: { color: "#666" },

  emptyText: {
    textAlign: "center",
    color: "#999",
    marginTop: 40,
    fontSize: 16,
  },

  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "tomato",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  fabText: { color: "white", fontSize: 30, paddingBottom: 5 },

  // 🔹 Estilos del modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    width: "80%",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  modalText: { textAlign: "center", fontSize: 16, color: "#555" },
  modalButton: {
    backgroundColor: "tomato",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 20,
  },
  modalButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
