import "./index.css";
import { LOGIN } from "../../graphql/mutations";
import { useMutation } from "@apollo/client";
import { saveToken, saveUserData } from "../../utils/localstorage";
import { setToken } from "../../utils/token";
import { useNavigate } from "react-router-dom";
import { LoginResponse } from "../../graphql/types";
import { useSetRecoilState } from "recoil";
import { userAtom } from "../../atoms/user";
import useFormInput from "../../hooks/useFormInput";

const LoginPage = () => {
  const username = useFormInput("");
  const password = useFormInput("");
  const setUserData = useSetRecoilState(userAtom)
  const navigate = useNavigate();

  const [login] = useMutation<LoginResponse>(LOGIN, {
    onError: (err) => console.log(err),
    onCompleted: ({ login }) => {
      const { accessToken, username } = login;
      setToken(accessToken);
      saveToken(accessToken);
      setUserData({ username });
      saveUserData({ username });
      clearFields();
      navigate("/");
    },
  });

  const clearFields = () => {
    void username.clean();
    void password.clean();
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      variables: {
        username: username.inputProps.value,
        password: password.inputProps.value,
      }
    })
  }

  return(
    <div className="login-page">
      <h1>Login Page</h1>
      <form onSubmit={onSubmit} className="login-form">
        <div className="input-container">
          <label htmlFor="username">Usuario* :</label>
          <input
            type="text"
            name="username"
            id="username"
            placeholder="Usuario..."
            {...username.inputProps}
          />
        </div>

        <div className="input-container">
          <label htmlFor="password">Contraseña* :</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Contraseña..."
            {...password.inputProps}
          />
        </div>
        <button type="submit" className="login-button">Ingresar</button>
      </form>
    </div>
  )
}

export default LoginPage;