import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { register } from "../../_services/auth.js";
import "./style.css";
import useLoadingSpinner from "../../components/LoadingModal.jsx";
import useConfirmDialog from "../../components/ConfirmModal.jsx";

const Register = () => {
  const [formData, setFormData] = useState({});

  const { loading, LoadingSpinner } = useLoadingSpinner();
  const { confirm, ConfirmDialog } = useConfirmDialog();

  const navigate = useNavigate();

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
      const user = await register(payload);

      const { customer_id, name } = user;
      const text = `Selamat ${name}, Registrasi berhasil. simpan ${customer_id} sebagai ID untuk Sign In ke dalam Website`;

      await confirm(text, "success", "neutral");

      navigate("/login");
    } catch (error) {
      console.log(`Message: ${error}`);
      await confirm(`Message: ${error}`, "failed", "neutral");
    } finally {
      loading(false);
    }
  };

  return (
    <main className="auth-page" id="register">
      <div className="top-section">
        <Link to={"/login"} className="sign-button">
          SIGN IN
        </Link>
        <Link to={"/register"} className="sign-button active">
          SIGN UP
        </Link>
      </div>
      <div className="bottom-section">
        <div className="form-input">
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Masukan nama anda"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="text"
            name="phone_number"
            id="phone_number"
            placeholder="Masukan nomor telepon anda"
            value={formData.phone_number}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Buat Password"
            autoComplete="new-password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div className="form-button">
          <button type="submit" onClick={handleSubmit}>
            SIGN UP
          </button>
        </div>
      </div>
      <LoadingSpinner />
      <ConfirmDialog />
    </main>
  );
};

export default Register;
