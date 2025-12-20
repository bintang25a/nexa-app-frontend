import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { login } from "../../_services/auth.js";
import "./style.css";
import useLoadingSpinner from "../../components/LoadingModal.jsx";
import useConfirmDialog from "../../components/ConfirmModal.jsx";

const Login = () => {
  const [formData, setFormData] = useState({});

  const { loading, LoadingSpinner } = useLoadingSpinner();
  const { confirm, ConfirmDialog } = useConfirmDialog();

  const id = localStorage.getItem("customer_id");
  const navigate = useNavigate();

  useEffect(() => {
    setFormData({
      customer_id: id,
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async () => {
    loading(true);
    const payload = JSON.stringify(formData);
    try {
      await login(payload);

      navigate("/dashboard");
    } catch (error) {
      console.log(`Message: ${error}`);
      await confirm(`Message: ${error}`, "failed", "neutral");
    } finally {
      loading(false);
    }
  };

  return (
    <main className="auth-page" id="login">
      <div className="top-section">
        <Link to={"/login"} className="sign-button active">
          SIGN IN
        </Link>
        <Link to={"/register"} className="sign-button">
          SIGN UP
        </Link>
      </div>
      <div className="bottom-section">
        <div className="form-input">
          <input
            type="text"
            name="key"
            id="key"
            placeholder="Customer ID / Phone Number"
            value={formData.key || ""}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Password"
            autoComplete="new-password"
            value={formData.password || ""}
            onChange={handleChange}
          />
        </div>
        <div className="form-button">
          <button type="submit" onClick={handleSubmit}>
            SIGN IN
          </button>
        </div>
      </div>
      <LoadingSpinner />
      <ConfirmDialog />
    </main>
  );
};

export default Login;
