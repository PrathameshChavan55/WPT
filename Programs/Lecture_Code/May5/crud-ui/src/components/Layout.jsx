
import { useLocation } from "react-router-dom";


const Layout = () => {
    const location = useLocation();
  return location.pathname !== "/" ? <Navigation /> : null;
}

export default Layout
