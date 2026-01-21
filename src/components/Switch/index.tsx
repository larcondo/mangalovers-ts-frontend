import "./index.css";

interface SwitchProps {
  id: string;
  isChecked: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Switch = ({ id, isChecked, onChange }: SwitchProps) => {
  return (
    <label htmlFor={id} className="switch">
      <input
        type="checkbox"
        name={id}
        id={id}
        checked={isChecked}
        className="checkbox"
        onChange={onChange}
      />
      <span className="slider"></span>
    </label>
  );
};

export default Switch;
