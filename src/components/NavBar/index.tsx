import "./index.css";
import { Link, useLocation } from "react-router-dom";

import NavigationLink from "./NavigationLink";

const NavBar = () => {
  const { pathname } = useLocation();

  return(
    <nav className="nav-bar">
      <section className="links">
        <NavigationLink path="/" text="Home" currentPath={pathname} />
        <NavigationLink path="/series" text="Series" currentPath={pathname} />
        <NavigationLink path="/volumes" text="Volumenes" currentPath={pathname} />
        <NavigationLink path="/user/series" text="Mis Series" currentPath={pathname} />
        <NavigationLink path="/user/volumes" text="Mis Volumenes" currentPath={pathname} />
        <NavigationLink path="/user/summary" text="Mi Colección" currentPath={pathname} />
      </section>
      <section className="login">
        <Link to={"/login"}>Login</Link>
      </section>
    </nav>
  )
}



export default NavBar