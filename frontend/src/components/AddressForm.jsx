import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { Link } from "react-router-dom";
import AddressField from "./AddressField.jsx";
import "./AddressForm.css";

export default function AddressForm({ initialAddress, errors, otherCurrent, submitLabel, onSave }) {
  const [address, setAddress] = useState(initialAddress);
  const [saving, setSaving] = useState(false);
  const [asking, setAsking] = useState(false);
  const form = useRef(null);
  const currentBox = useRef(null);
  const alertBox = useRef(null);
  const errorCount = Object.keys(errors).length;

  // Focus the first box with an error, or the message.
  useEffect(() => {
    (form.current.querySelector('[aria-invalid="true"]') ?? alertBox.current)?.focus();
  }, [errors]);

  const onChange = (event) => {
    const { name, value, type, checked } = event.target;
    if (name === "current") setAsking(false);
    setAddress({ ...address, [name]: type === "checkbox" ? checked : value });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (address.current && otherCurrent.length > 0 && !asking) {
      setAsking(true);
      return;
    }
    setAsking(false);
    setSaving(true);
    await onSave({
      ...address,
      endMonth: address.current ? "" : address.endMonth,
    });
    setSaving(false);
  };

  const question = `${otherCurrent.join(" and ")} ${
    otherCurrent.length === 1
      ? "is already your current address"
      : "are already your current addresses"
  }. Save this address as current too?`;

  return (
    <Form noValidate onSubmit={onSubmit} className="address-form" ref={form}>
      {errorCount > 0 && (
        <Alert variant="danger" className="address-form-alert" ref={alertBox} tabIndex={-1}>
          {errors.form ??
            `Please fix ${errorCount} ${errorCount === 1 ? "field" : "fields"} before saving.`}
        </Alert>
      )}

      <p className="address-form-hint">
        Fill the boxes from top to bottom. A box that says required needs an answer.
      </p>

      <div className="address-form-row">
        <AddressField
          label="Street address"
          name="street"
          value={address.street}
          onChange={onChange}
          error={errors.street}
          hint="The house number and the street name, for example 25 Main Street."
          required
          autoFocus
        />
        <AddressField
          label="Apartment or unit"
          name="unit"
          value={address.unit}
          onChange={onChange}
          error={errors.unit}
          optional
        />
      </div>

      <div className="address-form-row">
        <AddressField
          label="City"
          name="city"
          value={address.city}
          onChange={onChange}
          error={errors.city}
          required
        />
        <AddressField
          label="State or province"
          name="state"
          value={address.state}
          onChange={onChange}
          error={errors.state}
          optional
        />
      </div>

      <div className="address-form-row">
        <AddressField
          label="ZIP or postal code"
          name="zip"
          value={address.zip}
          onChange={onChange}
          error={errors.zip}
          optional
        />
        <AddressField
          label="Country"
          name="country"
          value={address.country}
          onChange={onChange}
          error={errors.country}
          required
        />
      </div>

      <div>
        <label className="address-form-choice">
          <input
            type="checkbox"
            name="current"
            checked={address.current}
            onChange={onChange}
            autoComplete="off"
            ref={currentBox}
          />
          <span>I live here now (no end month)</span>
        </label>
        <p className="address-form-hint">
          The start month and the end month both count as covered.
        </p>
      </div>

      <div className="address-form-row">
        <AddressField
          label="Start month"
          name="startMonth"
          type="month"
          value={address.startMonth}
          onChange={onChange}
          error={errors.startMonth}
          hint="The month you moved in."
          required
        />
        <AddressField
          label="End month"
          name="endMonth"
          type="month"
          value={address.current ? "" : address.endMonth}
          onChange={onChange}
          error={errors.endMonth}
          hint={
            address.current
              ? "The end month is not used because this is your current address. Uncheck “I live here now” to enter an end month."
              : "The month you moved out."
          }
          required={!address.current}
          min={address.startMonth}
          disabled={address.current}
        />
      </div>

      <fieldset className="address-form-landlord">
        <legend>
          Landlord <span className="address-form-optional">(optional)</span>
        </legend>
        <div className="address-form-row">
          <AddressField
            label="Name"
            name="landlordName"
            value={address.landlordName}
            onChange={onChange}
            error={errors.landlordName}
          />
          <AddressField
            label="Phone"
            name="landlordPhone"
            type="tel"
            value={address.landlordPhone}
            onChange={onChange}
            error={errors.landlordPhone}
          />
          <AddressField
            label="Email"
            name="landlordEmail"
            type="email"
            value={address.landlordEmail}
            onChange={onChange}
            error={errors.landlordEmail}
          />
        </div>
      </fieldset>

      <AddressField
        label="Notes"
        name="notes"
        type="textarea"
        value={address.notes}
        onChange={onChange}
        error={errors.notes}
        optional
      />

      {asking ? (
        <div className="address-form-actions">
          <p role="alert" className="address-form-confirm">
            {question}
          </p>
          <Button type="submit" className="address-form-save" disabled={saving} autoFocus>
            Yes, save
          </Button>
          <Button
            type="button"
            variant="outline-secondary"
            className="address-form-cancel"
            onClick={() => {
              setAsking(false);
              currentBox.current.focus();
            }}
          >
            Cancel
          </Button>
        </div>
      ) : (
        <div className="address-form-actions">
          <p className="address-form-hint address-form-unsaved">
            Nothing is saved until you select {submitLabel}.
          </p>
          <Button type="submit" className="address-form-save" disabled={saving}>
            {submitLabel}
          </Button>
          <Link className="btn btn-outline-secondary address-form-cancel" to="/addresses">
            Cancel
          </Link>
        </div>
      )}
    </Form>
  );
}

AddressForm.propTypes = {
  initialAddress: PropTypes.object.isRequired,
  errors: PropTypes.object.isRequired,
  otherCurrent: PropTypes.arrayOf(PropTypes.string).isRequired,
  submitLabel: PropTypes.string.isRequired,
  onSave: PropTypes.func.isRequired,
};
