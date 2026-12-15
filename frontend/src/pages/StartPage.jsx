import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./StartPage.css";

export default function StartPage() {
  const location = useLocation();
  const navigate = useNavigate();
  // Set by the register form: "Account created. Welcome, <username>".
  const [welcome] = useState(() => location.state?.welcome ?? "");
  const [announcement, setAnnouncement] = useState("");
  const headingRef = useRef(null);

  // The live region is already on the page, so filling it now is announced.
  // The router state is cleared so a reload doesn't show the message again.
  useEffect(() => {
    if (!welcome) return;
    setAnnouncement(welcome);
    // The Create account button is gone, so the keyboard focus goes to the title.
    headingRef.current?.focus();
    navigate(location.pathname, { replace: true, state: null });
    // Runs once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="start-page">
      {/* One block, so the empty message region adds no gap to the column. */}
      <div>
        <h1 ref={headingRef} tabIndex={-1}>
          Start
        </h1>
        <div role="status" aria-live="polite" aria-atomic="true">
          {announcement && <div className="start-page__welcome">{announcement}</div>}
        </div>
      </div>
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
