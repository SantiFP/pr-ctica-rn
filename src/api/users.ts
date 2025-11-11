import { User } from "@/types/User";
import axios from "axios";

export const getUsers = async (): Promise<User[]> => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/users");
  return response.data;
};
