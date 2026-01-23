import styles from "./LoginForm.module.css";
import { useState } from "react";
import { useSetRecoilState } from "recoil";
import { userAtom } from "@atoms/user";
import { useNavigate } from "react-router-dom";
import useLogin from "@hooks/useLogin";

import TextInput from "@components/TextInput";
import PasswordInput from "@components/PasswordInput";
import CircleLoader from "@components/CircleLoader/input";
import { ApolloError } from "@apollo/client";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading } = useLogin();
  const setUserData = useSetRecoilState(userAtom);
  const navigate = useNavigate();

  const clearFields = () => {
    setUsername("");
    setPassword("");
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await login({ username, password });
      if (data) {
        setUserData({ username: data.login.username });
      }
      clearFields();
      navigate("/");
    } catch (err) {
      if (err instanceof ApolloError) {
        alert(err.message);
      }
    }
  };

  return (
    <form onSubmit={onSubmit} className={styles.loginForm}>
      <TextInput
        id="login-username"
        label="Usuario*:"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <PasswordInput
        id="login-password"
        label="Contraseña*:"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit" className={styles.loginButton}>
        {loading ? <CircleLoader /> : "Ingresar"}
      </button>
    </form>
  );
};

export default LoginForm;
