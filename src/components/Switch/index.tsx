import "./index.css";

interface SwitchProps {
  id: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Switch = ({ id, onChange }: SwitchProps) => {
  return (
    <label htmlFor={id} className="switch">
      <input
        type="checkbox"
        name={id}
        id={id}
        className="checkbox"
        onChange={onChange}
      />
      <span className="slider"></span>
    </label>
  );
};

export default Switch;
