import { atom } from "recoil";
import { UserLoggedSimple } from "@/types";

export const userAtom = atom<UserLoggedSimple | null>({
  key: "userAtom",
  default: null,
});
