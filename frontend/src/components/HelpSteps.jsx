import { useRef, useState } from "react";
import PropTypes from "prop-types";
import "./HelpSteps.css";

// The drawing of each icon. It is cut out of a filled circle (see the mask below),
// so the strokes show the background behind the icon.
const ICONS = {
  add: <path d="M12 5v14M5 12h14" />,
  review: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-4.5-4.5" />
    </>
  ),
  fill: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5" />
    </>
  ),
  edit: (
    <>
      <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
      <path d="m13.5 6.5 4 4" />
    </>
  ),
};

// "How to use this page": a row of steps where only one is open at a time.
// On narrow screens the steps stack and the open one grows downward.
export default function HelpSteps({ id, steps, open = false }) {
  const [openIndex, setOpenIndex] = useState(0);
  const toggleRefs = useRef([]);

  function goToNext(index) {
    setOpenIndex(index);
    // Keyboard and screen reader users land on the step that just opened.
    toggleRefs.current[index]?.focus();
  }

  return (
    <details className="help-steps" open={open}>
      <summary>How to use this page</summary>
      <ol className="help-steps__list">
        {steps.map((step, index) => {
          const isOpen = index === openIndex;
          const next = steps[index + 1];
          const toggleId = `${id}-toggle-${index}`;
          const panelId = `${id}-panel-${index}`;
          const maskId = `${id}-icon-${index}`;
          return (
            <li
              key={step.label}
              className={`help-steps__step${isOpen ? " help-steps__step--open" : ""}`}
            >
              <button
                type="button"
                id={toggleId}
                ref={(element) => {
                  toggleRefs.current[index] = element;
                }}
                className="help-steps__toggle"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(index)}
              >
                <svg
                  className="help-steps__icon"
                  viewBox="-6 -6 36 36"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <mask
                      id={maskId}
                      maskUnits="userSpaceOnUse"
                      x="-6"
                      y="-6"
                      width="36"
                      height="36"
                    >
                      <rect x="-6" y="-6" width="36" height="36" fill="white" />
                      <g
                        fill="none"
                        stroke="black"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {ICONS[step.icon]}
                      </g>
                    </mask>
                  </defs>
                  <circle cx="12" cy="12" r="18" fill="currentColor" mask={`url(#${maskId})`} />
                </svg>
                <span className="help-steps__label">
                  <span className="help-steps__sr-only">Step </span>
                  {index + 1} {step.label}
                </span>
              </button>
              <div
                id={panelId}
                className="help-steps__panel"
                role="region"
                aria-labelledby={toggleId}
                hidden={!isOpen}
              >
                <p className="help-steps__title">{step.title}</p>
                {step.content}
                {next && (
                  <button
                    type="button"
                    className="help-steps__next"
                    onClick={() => goToNext(index + 1)}
                  >
                    Next: {next.label} →
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </details>
  );
}

HelpSteps.propTypes = {
  // Prefix for the element ids, unique on the page.
  id: PropTypes.string.isRequired,
  steps: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.oneOf(Object.keys(ICONS)).isRequired,
      label: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      content: PropTypes.node.isRequired,
    }),
  ).isRequired,
  open: PropTypes.bool,
};
