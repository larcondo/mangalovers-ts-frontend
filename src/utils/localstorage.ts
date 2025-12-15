import { UserLoggedSimple } from "@/types";
import { encryptData, decryptData } from "./encryption";
const KEYNAME = "mltoken";

export const getToken = () => localStorage.getItem(KEYNAME);

export const saveToken = (token: string) =>
  localStorage.setItem(KEYNAME, token);

export const clearToken = () => localStorage.removeItem(KEYNAME);

export const saveUserData = (userObject: UserLoggedSimple) => {
  const userEncrypted = encryptData(JSON.stringify(userObject));
  localStorage.setItem("user", userEncrypted);
};

export const getUserData = (): UserLoggedSimple | null => {
  const rawUser = localStorage.getItem("user");
  if (!rawUser) return null;

  const decrypted = decryptData(rawUser);
  return JSON.parse(decrypted) as UserLoggedSimple;
};

export const clearUserData = () => localStorage.removeItem("user");
