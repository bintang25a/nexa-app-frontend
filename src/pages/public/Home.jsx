import { Link } from "react-router-dom";
import NexaLogoImage from "../../../public/logo.png";

const Home = () => {
  return (
    <main className="nexa-splash-container">
      <div className="nexa-logo-section">
        <img src={NexaLogoImage} alt="Nexa Logo" className="nexa-logo-image" />
      </div>

      <div className="nexa-info-box">
        <h2 className="nexa-main-heading">
          Hubungkan Dunia mu dengan NEXA App
        </h2>
        <p className="nexa-sub-text">
          Kelola pulsa, paket, dan transaksi dalam satu aplikasi modern.
        </p>

        <div className="nexa-action-area">
          <Link to={"/login"} className="nexa-action-button">
            <svg viewBox="0 0 24 24" className="action-icon">
              <path
                d="M12 21l-1.41-1.41L15.17 14H3v-2h12.17l-4.58-4.59L12 5l8 8z"
                fill="#D49942"
              />
            </svg>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Home;
