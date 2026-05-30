import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../features/Login/TokenService";

const PrivateRoute = (props) => {
    const { allowedRole } = props;
    const token = getToken();
    const userRole = localStorage.getItem("role");

    // Check if token exists
    if (!token) {
        return <Navigate to="/" />;
    }

    // If roles are specified, check if user has the right role
    if (allowedRole && allowedRole.length > 0) {
        if (allowedRole.includes(userRole)) {
            return <Outlet />;
        } else {
            // Logged in but wrong role (e.g. student trying to access /list)
            return <Navigate to="/home" />;
        }
    }

    // Default: allow access if token exists
    return <Outlet />;
};

export default PrivateRoute;
