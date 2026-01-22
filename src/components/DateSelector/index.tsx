import "./index.css";
import { useState } from "react";

const monthsOptions = [
  { id: 1, value: "01", text: "Enero" },
  { id: 2, value: "02", text: "Febrero" },
  { id: 3, value: "03", text: "Marzo" },
  { id: 4, value: "04", text: "Abril" },
  { id: 5, value: "05", text: "Mayo" },
  { id: 6, value: "06", text: "Junio" },
  { id: 7, value: "07", text: "Julio" },
  { id: 8, value: "08", text: "Agosto" },
  { id: 9, value: "09", text: "Septiembre" },
  { id: 10, value: "10", text: "Octubre" },
  { id: 11, value: "11", text: "Noviembre" },
  { id: 12, value: "12", text: "Diciembre" },
];

const DateSelector = () => {
  const today = new Date();
  const [day, setDay] = useState(today.getDate().toString());
  const [month, setMonth] = useState(
    (today.getMonth() + 1).toString().padStart(2, "0"),
  );
  const [year, setYear] = useState(today.getFullYear().toString());

  const handleDayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { min, max, value } = e.target;

    if (parseInt(value) < parseInt(min) || value === "") {
      return setDay(min);
    }

    if (parseInt(value) > parseInt(max)) {
      return setDay(max);
    }

    setDay(e.target.value);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setYear(e.target.value);
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setMonth(e.target.value);
  };

  return (
    <>
      <div className="date-selector">
        <input
          type="number"
          name="day"
          id="day"
          min={1}
          max={month === "02" ? 28 : 31}
          value={day}
          onChange={handleDayChange}
          className="day-input"
        />
        <select
          name="month"
          id="month"
          value={month}
          onChange={handleMonthChange}
          className="month-select"
        >
          {monthsOptions.map((op) => (
            <option key={op.id} value={op.value}>
              {op.text}
            </option>
          ))}
        </select>
        <input
          type="number"
          name="year"
          id="year"
          min={1970}
          value={year}
          onChange={handleYearChange}
          className="year-input"
        />
      </div>
      <p>
        {year}-{month}-{day}
      </p>
    </>
  );
};

export default DateSelector;
