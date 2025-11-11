// src/context/UserContext.tsx
import { getUsers } from "@/src/api/users"; // 👈 import de la función que ya tenés
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

export type User = {
  id: string;
  name: string;
  email: string;
  imageUri?: string | null;
};

type UsersContextType = {
  users: User[];
  addUser: (user: Omit<User, "id">) => void;
  updateUser: (id: string, payload: Partial<Omit<User, "id">>) => void;
  removeUser?: (id: string) => void;
};

const UsersContext = createContext<UsersContextType | undefined>(undefined);

export function UsersProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
   const { token, getUsers : getBackendUsers } = useAuth();

  // 🔹 Cargar usuarios locales + de la API al iniciar
   const loadUsers = async () => {
    try {
      if (!token) {
        console.log("⚠️ No hay token, no se puede obtener usuarios del backend");
        return;
      }

      // 1️⃣ Usuarios del backend (ruta protegida)
      const backendRaw = await getBackendUsers();
      console.log(getBackendUsers);
      const backendUsers: User[] = backendRaw.map((u: any) => ({
        id: u.id.toString(),
        name: u.name,
        email: u.email,
        imageUri: null,
      }));

      // 2️⃣ Usuarios de la API externa
      const externalRaw = await getUsers();
      const externalUsers: User[] = externalRaw.map((u: any) => ({
        id: `ext-${u.id}`, // prefijo para evitar conflicto con los del backend
        name: u.name,
        email: u.email,
        imageUri: null,
      }));

      // 3️⃣ Combinar sin duplicar por email
      const combined = [
        ...backendUsers,
        ...externalUsers.filter(
          (ext) => !backendUsers.some((b) => b.email === ext.email)
        ),
      ];

      setUsers(combined);
    } catch (error: any) {
      console.error("❌ Error cargando usuarios:", error.message);
    }
  };

  // Cargar al montar o si cambia el token
  useEffect(() => {
    loadUsers();
  }, [token]);


  // 🔸 Guardar en AsyncStorage
  const saveUsers = async (newUsers: User[]) => {
    try {
      await AsyncStorage.setItem("users", JSON.stringify(newUsers));
    } catch (error) {
      console.error("Error guardando usuarios:", error);
    }
  };

  const addUser = (user: Omit<User, "id">) => {
    const newUser: User = { ...user, id: Date.now().toString() };
    
    const updated = [...users, newUser];
    setUsers(updated);
    saveUsers(updated);
  };

  const updateUser = (id: string, payload: Partial<Omit<User, "id">>) => {
    const updated = users.map((u) => (u.id === id ? { ...u, ...payload } : u));
    setUsers(updated);
    saveUsers(updated);
  };

  const removeUser = (id: string) => {
    const updated = users.filter((u) => u.id !== id);
    setUsers(updated);
    saveUsers(updated);
  };


  return (
    <UsersContext.Provider value={{ users, addUser, updateUser, removeUser }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UsersContext);
  if (!context) {
    throw new Error("useUsers must be used within a UsersProvider");
  }
  return context;
}
