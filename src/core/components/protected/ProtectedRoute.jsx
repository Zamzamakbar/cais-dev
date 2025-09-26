import { Navigate } from "react-router-dom";
import { isAuthenticated, getToken } from "../../../pages/auth/services/authServices"

function ProtectedRoute({ children }) {
  const authenticated = isAuthenticated();
  const token = getToken();

  if (!authenticated || !token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;