import "./index.css";

interface StatValueProps {
  value?: number;
  text?: string;
}

const StatValue = ({ value = 0, text = "missing"}: StatValueProps) => {
  return(
    <div className="stat-value flex-column align-center">
      <div className="number flex-column justify-center">
        <p>{ value }</p>
      </div>
      <p className="text">{ text }</p>
    </div>
  )
}

export default StatValue;