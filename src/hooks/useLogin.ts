import { LOGIN } from "@graphql/mutations";
import { ApolloError, useMutation } from "@apollo/client";
import { LoginResponse, LoginVar } from "@graphql/types";
import { setToken } from "@utils/token";
import { saveToken, saveUserData } from "@utils/localstorage";
import { Credentials } from "@/types";

const useLogin = () => {
  const [mutate, { loading }] = useMutation<LoginResponse, LoginVar>(LOGIN);

  const login = async (credentials: Credentials) => {
    try {
      const { data } = await mutate({
        variables: credentials,
      });
      if (data) {
        const { accessToken, username } = data.login;
        setToken(accessToken);
        saveToken(accessToken);
        saveUserData({ username });
      }
      return data;
    } catch (err) {
      if (err instanceof ApolloError) {
        console.log(err.message);
      }
      throw err;
    }
  };

  return { login, loading };
};

export default useLogin;
