import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { isAuthenticated } from "../_services/auth";

const ProtectedRoute = ({ children }) => {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const result = await isAuthenticated();
        setIsAuth(result);
      } catch (error) {
        console.error("Authentication check failed:", error);
        setIsAuth(false);
      } finally {
        setAuthChecked(true);
      }
    };

    checkAuthentication();
  }, []);

  if (!authChecked) {
    return null;
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
