import "./index.css";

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
    <div className="text-area-input">
      <label htmlFor={id}>{label}</label>
      <textarea name={id} id={id} value={value} onChange={onChange}></textarea>
    </div>
  );
};

export default TextAreaInput;
