import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { formatRange, haveVerb, monthsLabel, monthsSubject } from "../utils/addressMonths.js";
import "./AddressGapCheck.css";

const streetLink = (address) => (
  <Link to={`/addresses/${encodeURIComponent(address._id)}/edit`}>{address.street}</Link>
);

// A street such as "Elm St." already ends the sentence
const period = (address) => (address.street.endsWith(".") ? "" : ".");

export default function AddressGapCheck({ check, currentIds, endMonths }) {
  const gapCount = check.gaps.length;
  const overlapCount = check.overlaps.length;

  let gapText = "No gaps";
  if (gapCount > 0) {
    gapText = `${gapCount} ${gapCount === 1 ? "gap" : "gaps"}`;
  }

  let overlapText = "No overlaps";
  if (overlapCount > 0) {
    overlapText = `${overlapCount} ${overlapCount === 1 ? "overlap" : "overlaps"}`;
  }

  // Inside the dates of another address, no single end or start month clears the overlap
  const nextStep = (first, second) => {
    if (currentIds.includes(first._id)) {
      return (
        <>
          {streetLink(first)} is saved as your current address, so it has no end month. Give it an
          end month or correct the dates of {streetLink(second)}
          {period(second)}
        </>
      );
    }
    if (!currentIds.includes(second._id) && endMonths[second._id] < endMonths[first._id]) {
      return (
        <>
          The dates of {streetLink(second)} lie inside the dates of {streetLink(first)}
          {period(first)} Correct the dates of {streetLink(second)} or of {streetLink(first)}
          {period(first)}
        </>
      );
    }
    return (
      <>
        Correct the end month of {streetLink(first)} or the start month of {streetLink(second)}
        {period(second)}
      </>
    );
  };

  return (
    <section className="address-gap-check" aria-label="Gap check">
      <div className="address-gap-check-header">
        <h2 className="address-gap-check-title">Gap check</h2>
        <p className="address-gap-check-range">
          Last {check.years} years · {formatRange(check.from, check.to)}
        </p>
      </div>

      <div className="address-gap-check-figures">
        <p className="address-gap-check-figure">
          <strong>
            {check.coveredMonths} / {check.totalMonths}
          </strong>
          <small>months covered</small>
        </p>
        <p
          className={`address-gap-check-figure ${gapCount > 0 ? "address-gap-check-figure-gaps" : "address-gap-check-figure-ok"}`}
        >
          <strong>{gapText}</strong>
          <small>{monthsLabel(check.totalMonths - check.coveredMonths)} unrecorded</small>
        </p>
        <p
          className={`address-gap-check-figure ${overlapCount > 0 ? "address-gap-check-figure-overlaps" : "address-gap-check-figure-ok"}`}
        >
          <strong>{overlapText}</strong>
          <small>{monthsLabel(check.overlapMonths)} at two addresses</small>
        </p>
      </div>

      <progress
        className="address-gap-check-progress"
        value={check.coveredMonths}
        max={check.totalMonths}
        aria-label="Months covered"
      />

      {gapCount === 0 && overlapCount === 0 ? (
        <p className="address-gap-check-clear">
          Every month of the last {check.years} years has one address.
        </p>
      ) : (
        <ul className="address-gap-check-list">
          {check.gaps.map((gap) => (
            <li key={gap.from} className="address-gap-check-gap">
              <span>
                <strong>{monthsSubject(gap.from, gap.to, gap.months)}</strong>{" "}
                {haveVerb(gap.months)} no address. Add the address where you lived then.
              </span>
              <Link
                className="btn btn-primary address-gap-check-fill"
                to={`/addresses/new?start=${encodeURIComponent(gap.from)}&end=${encodeURIComponent(gap.to)}`}
              >
                Add address for these months
              </Link>
            </li>
          ))}
          {check.overlaps.map(({ from, to, months, addresses: [first, second] }) => (
            <li key={`${first._id}-${second._id}`} className="address-gap-check-overlap">
              <strong>{monthsSubject(from, to, months)}</strong> {haveVerb(months)} two addresses,{" "}
              {streetLink(first)} and {streetLink(second)}
              {period(second)} {nextStep(first, second)}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

AddressGapCheck.propTypes = {
  check: PropTypes.shape({
    years: PropTypes.number.isRequired,
    from: PropTypes.string.isRequired,
    to: PropTypes.string.isRequired,
    totalMonths: PropTypes.number.isRequired,
    coveredMonths: PropTypes.number.isRequired,
    gaps: PropTypes.arrayOf(PropTypes.object).isRequired,
    overlaps: PropTypes.arrayOf(PropTypes.object).isRequired,
    overlapMonths: PropTypes.number.isRequired,
  }).isRequired,
  currentIds: PropTypes.arrayOf(PropTypes.string).isRequired,
  endMonths: PropTypes.objectOf(PropTypes.string).isRequired,
};
