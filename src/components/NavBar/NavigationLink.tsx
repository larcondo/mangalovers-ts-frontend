import { Link } from "react-router-dom";

interface NavigationLinkProps {
  path: string;
  text: string;
  currentPath: string;
}

const NavigationLink = ({ path, text, currentPath }: NavigationLinkProps) => {  
  return(
    <Link to={path} className={ currentPath === path ? "navigation-link active" : "navigation-link"}>
      { text }
    </Link>
  )
}

export default NavigationLink;