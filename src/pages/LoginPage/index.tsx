import "./index.css";
import { useState } from "react";
import { LOGIN } from "../../graphql/mutations";
import { useMutation } from "@apollo/client";
import { saveToken, saveUserData } from "../../utils/localstorage";
import { setToken } from "../../utils/token";
import { useNavigate } from "react-router-dom";
import { UserLogged } from "../../types";
import { useSetRecoilState } from "recoil";
import { userAtom } from "../../atoms/user";

interface LoginResponse {
  login: UserLogged;
}

const LoginPage = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const setUserData = useSetRecoilState(userAtom)
  const navigate = useNavigate();

  const [login] = useMutation(LOGIN, {
    onError: (err) => console.log(err),
    onCompleted: ({ login }: LoginResponse) => {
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
    setUsername("");
    setPassword("");
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      variables: {
        username,
        password
      }
    })
  }

  return(
    <div>
      <h1>Login Page</h1>
      <form onSubmit={onSubmit} className="login-form">
          <div className="input-container">
            <label htmlFor="username">Usuario*:</label>
            <input
              type="text"
              name="username"
              id="username"
              value={username}
              onChange={({ target }) => setUsername(target.value)}
              placeholder="Usuario..."
              autoComplete="Lucas"
            />
          </div>

          <div className="input-container">
            <label htmlFor="password">Contraseña*:</label>
            <input
              type="password"
              name="password"
              id="password"
              value={password}
              onChange={({ target }) => setPassword(target.value)}
              placeholder="Contraseña..."
            />
          </div>
          <button type="submit" className="login-button">Ingresar</button>
      </form>
    </div>
  )
}

export default LoginPage;