import "./index.css";
import { Link, useLocation } from "react-router-dom";
import { useRecoilState } from "recoil";
import { userAtom } from "../../atoms/user";

import NavigationLink from "./NavigationLink";

const NavBar = () => {
  const { pathname } = useLocation();
  const [user] = useRecoilState(userAtom);

  return(
    <nav className="nav-bar">
      <section className="links">
        <NavigationLink path="/" text="Home" currentPath={pathname} />
        <NavigationLink path="/series" text="Series" currentPath={pathname} />
        <NavigationLink path="/volumes" text="Volumenes" currentPath={pathname} />
        { user &&
          <>
            <NavigationLink path="/user/series" text="Mis Series" currentPath={pathname} />
            <NavigationLink path="/user/volumes" text="Mis Volumenes" currentPath={pathname} />
            <NavigationLink path="/user/summary" text="Mi Colección" currentPath={pathname} />
          </>
        }
      </section>
      <section className="login">
        {
          user
            ? <p>{ user.username }</p>
            : <Link to={"/login"}>Login</Link>
        }
      </section>
    </nav>
  )
}



export default NavBar