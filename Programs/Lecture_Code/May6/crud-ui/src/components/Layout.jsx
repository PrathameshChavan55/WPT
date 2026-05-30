import { useLocation, Outlet } from "react-router-dom";
import Navigation from "./NavigationBar";

const Layout = () => {
  const location = useLocation();

  return (
    <>
      {location.pathname !== "/" && <Navigation />}
      <Outlet />
    </>
  );
};

export default Layout;