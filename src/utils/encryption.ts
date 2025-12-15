import CryptoJS from "crypto-js";

const SEKRET_KEY = import.meta.env.VITE_SEKRET_KEY;

export const encryptData = (data: string): string => {
  const ciphertext = CryptoJS.AES.encrypt(data, SEKRET_KEY).toString();
  return ciphertext;
};

export const decryptData = (encrypted: string): string => {
  const bytes = CryptoJS.AES.decrypt(encrypted, SEKRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};
