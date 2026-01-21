import "./index.css";

interface SuccessPopupProps {
  message: string;
  onClose: () => void;
}

const SuccessPopup = ({ message, onClose }: SuccessPopupProps) => {
  if (!message) return null;

  return (
    <div className="success-popup">
      <span className="message">{message}</span>
      <button type="button" onClick={onClose} className="close-button">
        X
      </button>
    </div>
  );
};

export default SuccessPopup;
