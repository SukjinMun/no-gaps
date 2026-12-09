import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { formatRange, haveVerb, monthsLabel, monthsSubject } from "../utils/addressMonths.js";
import "./AddressGapCheck.css";

const streetLink = (address) => (
  <Link to={`/addresses/${encodeURIComponent(address._id)}/edit`}>{address.street}</Link>
);

export default function AddressGapCheck({ check, currentIds }) {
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
              {streetLink(first)} and {streetLink(second)}.{" "}
              {currentIds.includes(first._id) ? (
                <>
                  {streetLink(first)} is saved as your current address, so it has no end month. Give
                  it an end month or correct the dates of {streetLink(second)}.
                </>
              ) : (
                <>
                  Correct the end month of {streetLink(first)} or the start month of{" "}
                  {streetLink(second)}.
                </>
              )}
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
};
