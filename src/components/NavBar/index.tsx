import styles from "./index.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import useLogout from "@hooks/useLogout";

import NavigationLink from "./NavigationLink";
import UserSection from "./UserSection";

const NavBar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useLogout();

  const onLogout = () => {
    void logout();
    navigate("/login");
  };

  return (
    <nav className={styles.navBar}>
      <section className={styles.links}>
        <NavigationLink path="/" text="Home" currentPath={pathname} />
        <NavigationLink path="/series" text="Series" currentPath={pathname} />
        <NavigationLink
          path="/volumes"
          text="Volumenes"
          currentPath={pathname}
        />
        {user && (
          <>
            <NavigationLink
              path="/user/series"
              text="Mis Series"
              currentPath={pathname}
            />
            <NavigationLink
              path="/user/volumes"
              text="Mis Volumenes"
              currentPath={pathname}
            />
            <NavigationLink
              path="/user/summary"
              text="Mi Colección"
              currentPath={pathname}
            />
          </>
        )}
      </section>
      <UserSection user={user} onLogout={onLogout} />
    </nav>
  );
};

export default NavBar;
