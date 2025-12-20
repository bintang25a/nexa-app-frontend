import { FaHome, FaUser, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../../public/logo.png";

const Aside = ({ params }) => {
  return (
    <aside>
      <Link to={"/"} className="logo-container">
        <img src={logo} alt="Logo" />
      </Link>
      <div className="list-container">
        <Link
          to={"/dashboard"}
          className={params === "/dashboard" ? "list active" : "list"}
        >
          <FaHome className="icon" />
          Dashboard
        </Link>
        <Link
          to={"/search"}
          className={params === "/search" ? "list active" : "list"}
        >
          <FaSearch className="icon" />
          Search
        </Link>
        <Link
          to={"/"}
          className={params === "/profile" ? "list active" : "list"}
        >
          <FaUser className="icon" />
          Profile
        </Link>
      </div>
    </aside>
  );
};

export default Aside;
