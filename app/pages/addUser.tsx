import AddUser from "@/src/components/addUser";
import { useNavigation } from "expo-router";
import { useLayoutEffect } from "react";

export default function AddUserPage() {
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({ title: "Agregar usuario" });
  }, [navigation]);

  return (
    <>
      <AddUser />
    </>
  );
}
