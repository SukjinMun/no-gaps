import { useId } from "react";
import PropTypes from "prop-types";
import Form from "react-bootstrap/Form";
import "./AddressField.css";

export default function AddressField({
  label,
  name,
  value,
  onChange,
  error = "",
  hint = "",
  type = "text",
  optional = false,
  required = false,
  autoFocus = false,
  min,
  disabled = false,
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ");

  return (
    <div className="address-field">
      <Form.Label className="address-field-label" htmlFor={id}>
        {label}
        {optional && <span className="address-field-optional"> (optional)</span>}
        {required && <span className="address-field-required"> (required)</span>}
      </Form.Label>
      <Form.Control
        {...(type === "textarea" ? { as: "textarea", rows: 3 } : { type })}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        // A past address is not the saved address that the browser would offer.
        autoComplete="off"
        autoFocus={autoFocus}
        min={min}
        placeholder={type === "month" ? "YYYY-MM" : undefined}
        disabled={disabled}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy || undefined}
      />
      {hint && (
        <p className="address-field-hint" id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="address-field-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

AddressField.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
  hint: PropTypes.string,
  type: PropTypes.string,
  optional: PropTypes.bool,
  required: PropTypes.bool,
  autoFocus: PropTypes.bool,
  min: PropTypes.string,
  disabled: PropTypes.bool,
};
