import { Navigate } from "react-router-dom";
import { isAuthenticated, getToken } from "../../../pages/auth/services/authServices";

function ProtectedRoute({ children }) {
  const authenticated = isAuthenticated();
  const token = getToken();

  console.log("ProtectedRoute - authenticated:", authenticated, "token:", token); // Debug

  if (authenticated === undefined || token === undefined) {
    console.warn("Authentication or token check failed, redirecting to /login");
    return <Navigate to="/login" replace />;
  }

  if (!authenticated || !token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;