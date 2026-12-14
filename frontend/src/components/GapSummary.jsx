import PropTypes from "prop-types";
import { gapShape } from "../utils/activityShape.js";
import { formatMonth, formatPeriod } from "../utils/months.js";
import "./GapSummary.css";

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

export default function GapSummary({ summary, onAddForGap }) {
  const { range, totalMonths, coveredMonths, explainedMonths, unrecordedMonths, gaps } = summary;
  const coveredPercent = Math.round((coveredMonths / totalMonths) * 100);
  const missingPercent = 100 - coveredPercent;

  return (
    <section className="gap-summary" aria-labelledby="gap-title">
      <div className="gap-summary__header">
        <h2 id="gap-title">Gap check</h2>
        <span className="gap-summary__range">
          Last {range.years} years · {formatMonth(range.start)} – {formatMonth(range.end)}
        </span>
      </div>

      <div className="gap-summary__stats">
        <p className="gap-summary__stat">
          <strong>
            {coveredMonths} / {totalMonths}
          </strong>
          <small>months covered</small>
        </p>
        <p className="gap-summary__stat">
          <strong
            className={gaps.length > 0 ? "gap-summary__value--gap" : "gap-summary__value--ok"}
          >
            {gaps.length === 0 ? "No gaps" : plural(gaps.length, "gap")}
          </strong>
          <small>{plural(unrecordedMonths, "month")} unrecorded</small>
        </p>
        <p className="gap-summary__stat">
          <strong className="gap-summary__value--explained">
            {plural(explainedMonths, "month")}
          </strong>
          <small>explained (other activity)</small>
        </p>
      </div>

      <div className="gap-summary__progress">
        <progress
          className="gap-summary__bar"
          value={coveredPercent}
          max={100}
          aria-label={`${coveredPercent}% of the last ${range.years} years recorded, ${missingPercent}% unrecorded`}
        >
          {coveredPercent}%
        </progress>
        <p className="gap-summary__bar-legend" aria-hidden="true">
          <span className="gap-summary__bar-recorded">{coveredPercent}% recorded</span>
          <span className="gap-summary__bar-missing">{missingPercent}% unrecorded</span>
        </p>
      </div>

      {gaps.length > 0 && (
        <ul className="gap-summary__gaps">
          {gaps.map((gap) => (
            <li key={gap.start} className="gap-summary__gap">
              <span>
                <strong>{formatPeriod(gap.start, gap.end)}</strong> · {plural(gap.months, "month")}{" "}
                unrecorded
              </span>
              <button type="button" className="gap-summary__fill" onClick={() => onAddForGap(gap)}>
                Add activity for these months
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

GapSummary.propTypes = {
  summary: PropTypes.shape({
    range: PropTypes.shape({
      start: PropTypes.string.isRequired,
      end: PropTypes.string.isRequired,
      years: PropTypes.number.isRequired,
    }).isRequired,
    totalMonths: PropTypes.number.isRequired,
    coveredMonths: PropTypes.number.isRequired,
    explainedMonths: PropTypes.number.isRequired,
    unrecordedMonths: PropTypes.number.isRequired,
    gaps: PropTypes.arrayOf(gapShape).isRequired,
  }).isRequired,
  onAddForGap: PropTypes.func.isRequired,
};
