import style from "./index.module.css";
import { useState } from "react";

interface DateTextInputProps {
  id: string;
  label?: string;
  placeholder?: string;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const DateTextInput = ({
  id,
  label = "Label",
  placeholder,
  value,
  onChange,
}: DateTextInputProps) => {
  const [invalid, setInvalid] = useState(true);

  const check = (e: React.ChangeEvent<HTMLInputElement>) => {
    const [dd, mm, yy] = e.target.value.split("/");

    if (dd && mm && yy) {
      const fechaStr = `${yy}-${mm}-${dd}`;
      const fecha = new Date(Number(yy), Number(mm) - 1, Number(dd));
      const validDate = fechaStr === fecha.toISOString().split("T")[0];
      setInvalid(!validDate);
    } else {
      setInvalid(true);
    }

    if (onChange) {
      onChange(e);
    }
  };

  return (
    <div className={style.dateTextInput}>
      <label htmlFor={id}>{label}</label>
      <input
        type="text"
        name={id}
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => check(e)}
      />
      {invalid && <span>X</span>}
    </div>
  );
};

export default DateTextInput;
