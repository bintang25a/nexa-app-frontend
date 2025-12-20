import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../_services/auth";

const AuthRoute = ({ children }) => {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuthStatus = async () => {
      const result = await isAuthenticated();
      setIsAuth(result);
      setAuthChecked(true);
    };

    checkAuthStatus();
  }, []);

  if (!authChecked) {
    return null; // atau <div>Loading...</div>
  }

  if (isAuth) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default AuthRoute;
