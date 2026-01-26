import styles from "./index.module.css";
import { useLocation } from "react-router-dom";

import NavigationLink from "./NavigationLink";
import UserSection from "./UserSection";

const NavBar = () => {
  const { pathname } = useLocation();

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
      </section>
      <UserSection />
    </nav>
  );
};

export default NavBar;
