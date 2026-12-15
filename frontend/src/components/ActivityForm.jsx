import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import Field from "./Field.jsx";
import MonthYearFieldset from "./MonthYearFieldset.jsx";
import TypePicker from "./TypePicker.jsx";
import { activityShape } from "../utils/activityShape.js";
import "./ActivityForm.css";

const TYPE_REQUIRED = "Choose what you're adding: work, school or other period.";

// A new activity starts with no type: the user chooses one first.
const EMPTY = {
  type: "",
  organization: "",
  title: "",
  startMonth: "",
  endMonth: "",
  isCurrent: false,
  contact: { name: "", role: "", phone: "", email: "" },
  notes: "",
};

const LABELS = {
  work: { organization: "Company", title: "Position" },
  school: { organization: "School", title: "Program" },
  other: { organization: "Organization (optional)", title: "Explanation" },
};

function toFormValues(activity) {
  return {
    ...EMPTY,
    ...activity,
    endMonth: activity?.endMonth ?? "",
    contact: { ...EMPTY.contact, ...(activity?.contact ?? {}) },
  };
}

export default function ActivityForm({ initialActivity, onSave, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(initialActivity));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const form = useRef(null);
  const heading = useRef(null);

  // The form opens further down the page, so the keyboard focus goes to its title.
  useEffect(() => {
    heading.current.focus({ preventScroll: true });
  }, []);

  // The disabled Save button lost the focus, so it goes to the first marked box.
  useEffect(() => {
    if (!formError) return;
    (form.current.querySelector('[aria-invalid="true"]') ?? heading.current).focus();
  }, [errors, formError]);

  const isEditing = Boolean(initialActivity?._id);
  // Undefined until a type is chosen; the fields that use it only show after that.
  const labels = LABELS[values.type];

  function setField(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function setContactField(name, value) {
    setValues((current) => ({ ...current, contact: { ...current.contact, [name]: value } }));
  }

  function handleTypeChange(type) {
    setField("type", type);
    setErrors((current) => {
      // The same object means no new render of the errors, so the focus stays on the cards.
      if (!current.type) return current;
      const next = { ...current };
      delete next.type;
      return next;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    // Without a type nothing is sent: the message shows above the cards and the
    // keyboard focus goes to the first option.
    if (!values.type) {
      setFormError("");
      setErrors({ type: TYPE_REQUIRED });
      form.current.querySelector('input[name="type"]').focus();
      return;
    }
    setSaving(true);
    setErrors({});
    setFormError("");
    try {
      await onSave({ ...values, endMonth: values.isCurrent ? null : values.endMonth });
    } catch (error) {
      setErrors(error.errors ?? {});
      setFormError(error.message);
      setSaving(false);
    }
  }

  const errorCount = Object.keys(errors).length;

  return (
    <section className="activity-form" aria-labelledby="form-title">
      <h2 id="form-title" ref={heading} tabIndex={-1}>
        {isEditing ? "Edit activity" : "Add activity"}
      </h2>

      <form className="activity-form__card" onSubmit={handleSubmit} noValidate ref={form}>
        {formError && (
          <div role="alert" className="activity-form__alert">
            {errorCount > 0
              ? `Please fix ${errorCount} field${errorCount === 1 ? "" : "s"} before saving.`
              : formError}
          </div>
        )}

        <TypePicker value={values.type} onChange={handleTypeChange} error={errors.type} />

        {/* The rest of the form shows once a type is chosen; its labels follow the type. */}
        {values.type && (
          <>
            <div className="activity-form__row">
              <Field id="organization" label={labels.organization} error={errors.organization}>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  value={values.organization}
                  onChange={(e) => setField("organization", e.target.value)}
                />
              </Field>
              <Field id="title" label={labels.title} error={errors.title}>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={values.title}
                  onChange={(e) => setField("title", e.target.value)}
                  placeholder={values.type === "other" ? "For example, family caregiving" : ""}
                />
              </Field>
            </div>

            <div className="activity-form__row">
              <MonthYearFieldset
                id="startMonth"
                legend="Start date"
                value={values.startMonth}
                onChange={(value) => setField("startMonth", value)}
                error={errors.startMonth}
              />
              <MonthYearFieldset
                id="endMonth"
                legend="End date"
                value={values.endMonth}
                onChange={(value) => setField("endMonth", value)}
                error={errors.endMonth}
                disabled={values.isCurrent}
              >
                <label className="activity-form__choice">
                  <input
                    type="checkbox"
                    name="isCurrent"
                    checked={values.isCurrent}
                    onChange={(e) => setField("isCurrent", e.target.checked)}
                  />
                  I still work or study here
                </label>
              </MonthYearFieldset>
            </div>

            <p className="activity-form__hint">
              Dates use month and year. The start and end months both count as covered.
            </p>

            <fieldset className="activity-form__contact">
              <legend>
                Contact <span className="activity-form__optional">(optional)</span>
              </legend>
              <div className="activity-form__row activity-form__row--pairs">
                <Field id="contactName" label="Name">
                  <input
                    id="contactName"
                    name="contactName"
                    type="text"
                    value={values.contact.name}
                    onChange={(e) => setContactField("name", e.target.value)}
                  />
                </Field>
                <Field id="contactRole" label="Role" hint="Supervisor, school office or reference.">
                  <input
                    id="contactRole"
                    name="contactRole"
                    type="text"
                    value={values.contact.role}
                    onChange={(e) => setContactField("role", e.target.value)}
                  />
                </Field>
                <Field id="contactPhone" label="Phone">
                  <input
                    id="contactPhone"
                    name="contactPhone"
                    type="tel"
                    value={values.contact.phone}
                    onChange={(e) => setContactField("phone", e.target.value)}
                  />
                </Field>
                <Field id="contactEmail" label="Email">
                  <input
                    id="contactEmail"
                    name="contactEmail"
                    type="email"
                    placeholder="name@example.com"
                    value={values.contact.email}
                    onChange={(e) => setContactField("email", e.target.value)}
                  />
                </Field>
              </div>
            </fieldset>

            <Field id="notes" label="Notes (optional)">
              <textarea
                id="notes"
                name="notes"
                rows={3}
                value={values.notes}
                onChange={(e) => setField("notes", e.target.value)}
              />
            </Field>
          </>
        )}

        <div className="activity-form__buttons">
          <button type="submit" className="activity-form__save" disabled={saving}>
            {saving ? "Saving…" : "Save activity"}
          </button>
          <button type="button" className="activity-form__cancel" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

ActivityForm.propTypes = {
  initialActivity: PropTypes.oneOfType([activityShape, PropTypes.object]),
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};
