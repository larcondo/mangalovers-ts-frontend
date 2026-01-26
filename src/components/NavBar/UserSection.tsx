import styles from "./UserSection.module.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useLogout from "@hooks/useLogout";
import { UserLoggedSimple } from "@/types";

const UserSection = () => {
  const { user, logout } = useLogout();
  const navigate = useNavigate();

  const onLogout = () => {
    void logout();
    navigate("/login");
  };

  return (
    <section className={styles.login}>
      {!user ? (
        <Link to={"/login"}>Login</Link>
      ) : (
        <UserSubMenu user={user} onLogout={onLogout} />
      )}
    </section>
  );
};

interface UserSubMenuProps {
  user: UserLoggedSimple;
  onLogout: () => void;
}

const UserSubMenu = ({ user, onLogout }: UserSubMenuProps) => {
  const [subMenuVisible, setSubMenuVisible] = useState(false);

  const hideDropDown = () => {
    setSubMenuVisible(false);
  };

  const toggleDropDown = () => {
    setSubMenuVisible(!subMenuVisible);
  };

  return (
    <>
      <button onClick={toggleDropDown} className={styles.userButton}>
        👤 {user.username}
      </button>
      {subMenuVisible && (
        <div className={styles.submenu}>
          <Link
            to={"/user/summary"}
            onClick={hideDropDown}
            className={styles.link}
          >
            Mi Colección
          </Link>
          <Link
            to={"/user/series"}
            onClick={hideDropDown}
            className={styles.link}
          >
            Mis Series
          </Link>
          <Link
            to={"/user/volumes"}
            onClick={hideDropDown}
            className={styles.link}
          >
            Mis Volumenes
          </Link>
          <button onClick={onLogout}>Log-out</button>
        </div>
      )}
    </>
  );
};

export default UserSection;
