import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

function ProtectedRoutes({ children }) {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/login" />;  // decided WHILE rendering
  }

  return children;
}
export default ProtectedRoutes