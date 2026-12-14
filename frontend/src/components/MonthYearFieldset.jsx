import PropTypes from "prop-types";
import "./MonthYearFieldset.css";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// The value stays a "YYYY-MM" string. While the user is still typing it can be
// incomplete (for example "20-03"); the server rejects it until it is complete.
function splitValue(value) {
  const [year = "", month = ""] = (value ?? "").split("-");
  return { year, month };
}

function joinValue(year, month) {
  return year || month ? `${year}-${month}` : "";
}

// A month select and a year text box grouped under one legend.
export default function MonthYearFieldset({
  id,
  legend,
  value,
  onChange,
  error,
  disabled = false,
  children,
}) {
  const { year, month } = disabled ? { year: "", month: "" } : splitValue(value);
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = error ? `${hintId} ${errorId}` : hintId;

  return (
    <fieldset className={`month-year${error ? " month-year--invalid" : ""}`}>
      <legend>{legend}</legend>
      <div className="month-year__parts">
        <div className="month-year__part">
          <label htmlFor={`${id}-month`}>Month</label>
          <select
            id={`${id}-month`}
            name={`${id}Month`}
            value={month}
            disabled={disabled}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            onChange={(e) => onChange(joinValue(year, e.target.value))}
          >
            <option value="">Select a month</option>
            {MONTHS.map((name, index) => {
              const number = String(index + 1).padStart(2, "0");
              return (
                <option key={number} value={number}>
                  {name}
                </option>
              );
            })}
          </select>
        </div>
        <div className="month-year__part">
          <label htmlFor={`${id}-year`}>Year</label>
          <input
            id={`${id}-year`}
            name={`${id}Year`}
            type="text"
            inputMode="numeric"
            maxLength={4}
            autoComplete="off"
            value={year}
            disabled={disabled}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            onChange={(e) => onChange(joinValue(e.target.value.replace(/\D/g, ""), month))}
          />
        </div>
      </div>
      <span className="month-year__hint" id={hintId}>
        For example: March 2019
      </span>
      {error && (
        <span className="month-year__error" id={errorId}>
          {error}
        </span>
      )}
      {children}
    </fieldset>
  );
}

MonthYearFieldset.propTypes = {
  id: PropTypes.string.isRequired,
  legend: PropTypes.string.isRequired,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
  disabled: PropTypes.bool,
  children: PropTypes.node,
};
