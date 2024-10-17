import "./index.css";

interface ActionButton {
  active?: boolean;
  type?: "wanted" | "readIt" | undefined;
  onClick: () => void;
  disabled?: boolean;
}

const Check = () => <span className="check-symbol">✓</span>

const ActionButton = ({ active = false, onClick, type, disabled = false }: ActionButton) => {
  const typeText = {
    wanted: "Lo tengo",
    readIt: "Leído",
  }

  const buttonClass = `action-button ${type ?? ""}${active ? " active" : "" }`
  const text = type ? typeText[type] : "Active";

  return(
    <button onClick={onClick} className={buttonClass} disabled={disabled}>
      { !active ? "+" : <Check /> } { text }
    </button>
  )
}

export default ActionButton;