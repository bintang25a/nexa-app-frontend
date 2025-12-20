import Aside from "../components/Aside";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { logout } from "../_services/auth";
import useLoadingSpinner from "../components/LoadingModal";
import "./style.css";
import Header from "../components/Header";

const Layout = () => {
  const { loading, LoadingSpinner } = useLoadingSpinner();
  const navigate = useNavigate();
  const location = useLocation();
  const fullPath = location.pathname;

  const text =
    fullPath == "/dashboard"
      ? "Dashboard"
      : fullPath == "/search"
      ? "Search Product"
      : "Profile";

  const handleLogout = async () => {
    loading(true);

    await logout();

    loading(false);
    navigate("/login");
  };

  return (
    <main className="dashboard">
      <Aside params={fullPath} />
      <main className="content">
        <Header handleLogout={handleLogout} text={text} />
        <Outlet />
      </main>
      <LoadingSpinner />
    </main>
  );
};

export default Layout;
