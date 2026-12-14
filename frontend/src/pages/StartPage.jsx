import { Link } from "react-router-dom";
import "./StartPage.css";

export default function StartPage() {
  return (
    <main className="start-page">
      <h1>Start</h1>
      <p className="start-page__lead">
        No Gaps keeps your past home addresses and your past jobs and schools for the long forms
        that ask for them. Each part shows you the months that are missing.
      </p>
      <div className="start-page__cards">
        <section className="start-page__card" aria-labelledby="start-addresses">
          <h2 id="start-addresses">Addresses</h2>
          <p>Every home address you lived at, with the missing months of the last 5 years.</p>
          <Link className="start-page__open" to="/addresses">
            Open Addresses
          </Link>
        </section>
        <section className="start-page__card" aria-labelledby="start-activities">
          <h2 id="start-activities">Jobs &amp; Schools</h2>
          <p>Every job and school, with the missing months of the last 10 years.</p>
          <Link className="start-page__open" to="/activities">
            Open Jobs &amp; Schools
          </Link>
        </section>
      </div>
    </main>
  );
}

// The page takes no props.
StartPage.propTypes = {};
