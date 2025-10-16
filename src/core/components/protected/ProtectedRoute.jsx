import { Navigate } from "react-router-dom";
import { isAuthenticated, getToken } from "@/pages/auth/services/authServices";

function ProtectedRoute({ children }) {
  const authenticated = isAuthenticated();
  const token = getToken();

  if (authenticated === undefined || token === undefined) {
    
    return <Navigate to="/login" replace />;
  }

  if (!authenticated || !token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;