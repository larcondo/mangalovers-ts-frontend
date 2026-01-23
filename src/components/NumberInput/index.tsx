import style from "./index.module.css";

interface NumberInputProps {
  id: string;
  label?: string;
  value: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const NumberInput = ({
  id,
  label = "Label",
  value,
  onChange,
}: NumberInputProps) => {
  return (
    <div className={style.numberInput}>
      <label htmlFor={id}>{label}</label>
      <input
        type="number"
        name={id}
        id={id}
        value={value}
        onChange={onChange}
        min={1}
        max={200}
        step={1}
      />
    </div>
  );
};

export default NumberInput;
