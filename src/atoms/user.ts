import { atom } from "recoil";

interface UserLogged {
  username: string;
}

export const userAtom = atom<UserLogged | null>({
  key: "userAtom",
  default: null,
})