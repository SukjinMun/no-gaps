import PropTypes from "prop-types";
import "./TypePicker.css";

// Icons from Lucide (https://lucide.dev): briefcase, graduation-cap and hourglass.
// ISC License, Copyright (c) 2026 Lucide Icons and Contributors.
// Permission to use, copy, modify, and/or distribute this software for any purpose with or
// without fee is hereby granted, provided that the above copyright notice and this permission
// notice appear in all copies.
const ICONS = {
  work: (
    <>
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </>
  ),
  school: (
    <>
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </>
  ),
  other: (
    <>
      <path d="M5 22h14" />
      <path d="M5 2h14" />
      <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
      <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
    </>
  ),
};

// The values are the ones stored in the database.
const OPTIONS = [
  { value: "work", title: "Work", description: "Job, internship or part-time work" },
  { value: "school", title: "School", description: "Degree, program or course" },
  {
    value: "other",
    title: "Other period",
    description: "Caring for family, job search, travel or another explained period",
  },
];

// "What are you adding?": the first question of the activity form.
export default function TypePicker({ value, onChange, error }) {
  const describedBy = error ? "activity-type-error activity-type-hint" : "activity-type-hint";

  return (
    <fieldset className="type-picker" aria-describedby={describedBy}>
      <legend className="type-picker__legend">What are you adding?</legend>
      <p className="type-picker__hint" id="activity-type-hint">
        Choose one. The rest of the form changes to match.
      </p>
      {error && (
        <p className="type-picker__error" id="activity-type-error">
          {error}
        </p>
      )}

      <div className="type-picker__options">
        {OPTIONS.map((option) => {
          const titleId = `activity-type-${option.value}-title`;
          const descriptionId = `activity-type-${option.value}-description`;
          return (
            <label key={option.value} className="type-picker__option">
              <input
                type="radio"
                name="type"
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                aria-labelledby={titleId}
                aria-describedby={descriptionId}
                aria-invalid={Boolean(error)}
              />
              <svg
                className="type-picker__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                {ICONS[option.value]}
              </svg>
              <span className="type-picker__text">
                <span className="type-picker__title" id={titleId}>
                  {option.title}
                </span>
                <span className="type-picker__description" id={descriptionId}>
                  {option.description}
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

TypePicker.propTypes = {
  // "work", "school", "other" or "" when nothing is chosen yet.
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
};
