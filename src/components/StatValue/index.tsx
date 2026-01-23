import style from "./index.module.css";

interface StatValueProps {
  value?: number;
  text?: string;
}

const StatValue = ({ value = 0, text = "missing" }: StatValueProps) => {
  return (
    <div className={`${style.statValue} flex-column align-center`}>
      <div className={`${style.number} flex-column justify-center`}>
        <p>{value}</p>
      </div>
      <p className={style.text}>{text}</p>
    </div>
  );
};

export default StatValue;
