import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import "./AlertModal.css";

const AlertModal = (isOpen, type, title, message, onClose) => {
  if (!isOpen) {
    return null;
  }

  const isSuccess = type === "success";
  const modalClass = isSuccess ? "modal-success" : "modal-error";

  const IconComponent = isSuccess ? FaCheckCircle : FaTimesCircle;

  const iconAltText = isSuccess ? "Success Icon" : "Error Icon";

  const Modal = () => {
    return (
      <div className="modal-backdrop" onClick={onClose}>
        <div
          className={`modal-content ${modalClass}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-icon" aria-label={iconAltText}>
            <IconComponent />
          </div>

          <div className="modal-title">{title}</div>
          <div className="modal-message">{message}</div>
          <button className="modal-close-button" onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    );
  };

  return { Modal };
};

export default AlertModal;
