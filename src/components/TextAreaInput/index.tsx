import style from "./index.module.css";

interface TextAreaInputProps {
  id: string;
  label?: string;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const TextAreaInput = ({
  id,
  label = "Label",
  value,
  onChange,
}: TextAreaInputProps) => {
  return (
    <div className={style.textAreaInput}>
      <label htmlFor={id}>{label}</label>
      <textarea name={id} id={id} value={value} onChange={onChange}></textarea>
    </div>
  );
};

export default TextAreaInput;
