import { useCallback, useEffect, useRef, useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import AddressGapCheck from "../components/AddressGapCheck.jsx";
import AddressTimeline from "../components/AddressTimeline.jsx";
import HelpSteps from "../components/HelpSteps.jsx";
import "./AddressesPage.css";

const HELP_STEPS = [
  {
    icon: "add",
    label: "Add",
    title: "Add your addresses",
    content: (
      <p>
        Press “+ Add address” for each address you lived at, with its start and end month. Check “I
        live here now” for your current address.
      </p>
    ),
  },
  {
    icon: "review",
    label: "Review",
    title: "Review the gaps",
    content: (
      <>
        <p>
          The gap check lists every period of the last 5 years with no address, and every period
          with two addresses.
        </p>
        <ul className="help-steps__colors">
          <li>
            <span className="help-steps__swatch help-steps__swatch--gap-row" />
            Yellow row: a period with no address.
          </li>
          <li>
            <span className="help-steps__swatch help-steps__swatch--overlap-row" />
            Red row: a period with two addresses.
          </li>
        </ul>
        <p>A move inside one month is not an overlap.</p>
      </>
    ),
  },
  {
    icon: "fill",
    label: "Fill",
    title: "Fill a gap",
    content: (
      <p>
        Press “Add address for these months” next to a gap. The form opens with those months filled
        in.
      </p>
    ),
  },
  {
    icon: "edit",
    label: "Edit",
    title: "Edit or delete",
    content: (
      <>
        <p>Use Edit or Delete on an address to change it or remove it.</p>
        <p className="help-steps__closing">
          And that’s it! You’ll never lose track of a home again.
        </p>
      </>
    ),
  },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = useState([]);
  const [check, setCheck] = useState(null);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("loading");
  const [deleteFailed, setDeleteFailed] = useState(false);
  const latestRequest = useRef(0);

  const reloadAddresses = useCallback(async () => {
    // A slow answer to an older filter text must not replace a newer one
    const request = ++latestRequest.current;
    try {
      const res = await fetch(`/api/addresses?q=${encodeURIComponent(query)}`);
      if (res.status === 401) {
        setStatus("login");
        return;
      }
      if (!res.ok) {
        throw new Error(`Status ${res.status}`);
      }
      const data = await res.json();
      if (request !== latestRequest.current) {
        return;
      }
      setAddresses(data.addresses);
      setCheck(data.check);
      setTotal(data.total);
      setStatus("ready");
    } catch (error) {
      console.error("Failed to load addresses:", error);
      if (request === latestRequest.current) {
        setStatus("error");
      }
    }
  }, [query]);

  useEffect(() => {
    // Waits only while the user types in the filter
    const timeout = setTimeout(reloadAddresses, query === "" ? 0 : 300);
    return () => clearTimeout(timeout);
  }, [reloadAddresses, query]);

  const deleteAddress = async (id) => {
    try {
      const res = await fetch(`/api/addresses/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error(`Status ${res.status}`);
      }
      setDeleteFailed(false);
    } catch (error) {
      console.error("Failed to delete address:", error);
      setDeleteFailed(true);
    }
    await reloadAddresses();
  };

  return (
    <main className="addresses-page">
      <div className="addresses-page-header">
        <div>
          <h1 className="addresses-page-title">Addresses</h1>
          <p className="addresses-page-lead">
            Every address you lived at, with any missing months and overlaps in the last 5 years
            flagged.
          </p>
        </div>
        {status === "ready" && (
          <Button as={Link} className="addresses-page-add" to="/addresses/new">
            + Add address
          </Button>
        )}
      </div>

      {/* Open for a user with no addresses yet, closed once they have some.
          total counts all of the user's addresses, not only the filtered ones. */}
      <HelpSteps id="addresses-help" steps={HELP_STEPS} open={status === "ready" && total === 0} />

      {status === "loading" && (
        <p role="status" className="addresses-page-status">
          Loading addresses...
        </p>
      )}

      {status === "login" && (
        <p className="addresses-page-status">
          Please{" "}
          <Link to="/login" reloadDocument>
            log in
          </Link>{" "}
          to see your addresses.
        </p>
      )}

      {status === "error" && (
        <Alert variant="danger" className="addresses-page-alert">
          The addresses could not be loaded. Try again.
        </Alert>
      )}

      {status === "ready" && (
        <>
          {deleteFailed && (
            <Alert variant="danger" className="addresses-page-alert">
              The address could not be deleted. Try again.
            </Alert>
          )}
          <AddressGapCheck check={check} />
          <AddressTimeline
            addresses={addresses}
            check={check}
            total={total}
            query={query}
            setQuery={setQuery}
            onDelete={deleteAddress}
          />
        </>
      )}
    </main>
  );
}

AddressesPage.propTypes = {};
