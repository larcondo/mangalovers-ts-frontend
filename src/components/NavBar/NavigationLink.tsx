import styles from "./NavigationLink.module.css";
import { Link } from "react-router-dom";

interface NavigationLinkProps {
  path: string;
  text: string;
  currentPath: string;
}

const NavigationLink = ({ path, text, currentPath }: NavigationLinkProps) => {
  return (
    <Link
      to={path}
      className={
        currentPath === path
          ? `${styles.navigationLink} ${styles.active}`
          : styles.navigationLink
      }
    >
      {text}
    </Link>
  );
};

export default NavigationLink;
