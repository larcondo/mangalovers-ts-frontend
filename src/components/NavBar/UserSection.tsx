import styles from "./UserSection.module.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { UserLoggedSimple } from "@/types";

interface UserSectionProps {
  user: UserLoggedSimple | null;
  onLogout: () => void;
}

const UserSection = ({ user, onLogout }: UserSectionProps) => {
  const [subMenuVisible, setSubMenuVisible] = useState<boolean>(false);

  return (
    <section className={styles.login}>
      {!user ? (
        <Link to={"/login"}>Login</Link>
      ) : (
        <>
          <button
            onClick={() => setSubMenuVisible(!subMenuVisible)}
            className={styles.userButton}
          >
            👤 {user.username}
          </button>
          {subMenuVisible && (
            <div className={styles.submenu}>
              <p>Nombre: {user.username}</p>
              <button onClick={onLogout}>Log-out</button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default UserSection;
