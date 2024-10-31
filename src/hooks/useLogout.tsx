import { useRecoilState } from "recoil";
import { userAtom } from "../atoms/user";
import { clearUserData, clearToken } from "../utils/localstorage";
import { client } from "../main";

const useLogout = () => {
  const [user, setUser] = useRecoilState(userAtom);

  const logout = async () => {
    await client.clearStore();
    setUser(null);
    clearToken();
    clearUserData();
  }

  return { user, logout };
}

export default useLogout;