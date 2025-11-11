// app/(tabs)/users/[id].tsx  (o donde tengas UserDetail)
import { useUsers } from "@/src/context/UserContext";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function UserDetail() {
  const { id } = useLocalSearchParams();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { users, removeUser } = useUsers();
  const navigation = useNavigation();
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const localUser = users.find((u) => u.id?.toString() === id?.toString());
      if (localUser) {
        setUser(localUser);
        navigation.setOptions({ title: localUser.name });
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        const data = await res.json();
        setUser(data);
        navigation.setOptions({ title: data.name });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id, users]);

  const handleEdit = () => {
    // navegar a la pantalla de edición con el mismo id
    router.push(`../pages/edit-user/${id}`);
  };

  const handleDelete = () => {
    if (!user || !user.id) return;
    Alert.alert("Confirmar", "¿Querés borrar este usuario?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Borrar",
        style: "destructive",
        onPress: () => {
          removeUser?.(user.id);
          router.back();
        },
      },
    ]);
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );

  if (!user)
    return (
      <View style={styles.center}>
        <Text>Usuario no encontrado</Text>
      </View>
    );

  const avatarUrl = user.imageUri ? user.imageUri : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || user.email)}&background=random&size=256`;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: avatarUrl }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
      </View>

      <View style={styles.details}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user.email}</Text>

        {user.phone && (
          <>
            <Text style={styles.label}>Teléfono:</Text>
            <Text style={styles.value}>{user.phone}</Text>
          </>
        )}

        {user.company && (
          <>
            <Text style={styles.label}>Empresa:</Text>
            <Text style={styles.value}>{user.company.name}</Text>
          </>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
          <Text style={styles.editText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// (estilos: podés reusar los tuyos, abajo un ejemplo)
const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: { alignItems: "center", marginBottom: 20 },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 12 },
  name: { fontSize: 22, fontWeight: "700", color: "#0a2c5a" },
  details: { backgroundColor: "#f9f9f9", padding: 16, borderRadius: 10 },
  label: { fontWeight: "600", marginTop: 8 },
  value: { color: "#555" },
  actions: { flexDirection: "row", justifyContent: "space-around", marginTop: 24 },
  editButton: { backgroundColor: "#0a2c5a", padding: 12, borderRadius: 8, minWidth: 120, alignItems: "center" },
  editText: { color: "#fff", fontWeight: "600" },
  deleteButton: { backgroundColor: "#fff", borderColor: "#e11", borderWidth: 1, padding: 12, borderRadius: 8, minWidth: 120, alignItems: "center" },
  deleteText: { color: "#e11", fontWeight: "600" },
});
