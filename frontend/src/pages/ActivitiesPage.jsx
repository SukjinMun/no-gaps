import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ActivityForm from "../components/ActivityForm.jsx";
import ActivityList from "../components/ActivityList.jsx";
import GapSummary from "../components/GapSummary.jsx";
import LifeTimeline from "../components/LifeTimeline.jsx";
import {
  createActivity,
  deleteActivity,
  getActivities,
  getGaps,
  updateActivity,
} from "../api/activitiesApi.js";
import HelpSteps from "../components/HelpSteps.jsx";
import "./ActivitiesPage.css";

const HELP_STEPS = [
  {
    icon: "add",
    label: "Add",
    title: "Add your jobs and schools",
    content: (
      <p>
        Press “+ Add activity” for each job and school. Give its start and end date; both months
        count as covered. If you are still there, check “I still work or study here”.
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
          The gap check lists every period of the last 10 years with no job, school or other
          activity.
        </p>
        <ul className="help-steps__colors">
          <li>
            <span className="help-steps__swatch help-steps__swatch--gap-bar" />
            Yellow in the timeline bar: months with nothing recorded.
          </li>
        </ul>
        <p>Working and studying at the same time is fine and is never flagged.</p>
      </>
    ),
  },
  {
    icon: "fill",
    label: "Fill",
    title: "Fill a gap",
    content: (
      <p>
        Click a yellow part of the timeline bar, or press “Add activity for these months”. The form
        opens with those months filled in. Use “Other activity” for months without work or school
        (for example, caregiving) so they count as explained.
      </p>
    ),
  },
  {
    icon: "edit",
    label: "Edit",
    title: "Edit or delete",
    content: (
      <>
        <p>Use Edit or Delete on an entry in the list to change it or remove it.</p>
        <p className="help-steps__closing">
          And that’s it! You’ll never have a gap in your life story again.
        </p>
      </>
    ),
  },
];

export default function ActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [summary, setSummary] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [message, setMessage] = useState("");
  // null = form closed; {} = new activity; an activity = editing it.
  const [formActivity, setFormActivity] = useState(null);
  const [highlightedId, setHighlightedId] = useState(null);
  const [listChanged, setListChanged] = useState(0);
  const formRef = useRef(null);
  const headingRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  // Set by the register form: "Account created. Welcome, <username>".
  const [welcome] = useState(() => location.state?.welcome ?? "");
  const [announcement, setAnnouncement] = useState("");

  // After registering: move the focus to the h1 and announce the welcome.
  // The live region is already on the page, so filling it now is announced.
  // The router state is cleared so a reload doesn't show the message again.
  useEffect(() => {
    if (!welcome) return;
    headingRef.current?.focus();
    setAnnouncement(welcome);
    navigate(location.pathname, { replace: true, state: null });
    // Runs once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const load = useCallback(async () => {
    try {
      const [list, gaps] = await Promise.all([getActivities(), getGaps(10)]);
      setActivities(list);
      setSummary(gaps);
      setStatus("ready");
    } catch (error) {
      setMessage(error.status === 401 ? "Please log in to see your history." : error.message);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // The highlight fades out by itself.
  useEffect(() => {
    if (!highlightedId) return undefined;
    const timer = setTimeout(() => setHighlightedId(null), 2000);
    return () => clearTimeout(timer);
  }, [highlightedId]);

  useEffect(() => {
    if (formActivity) formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [formActivity]);

  // The control that had the focus is gone, so the focus goes to the title of the list.
  useEffect(() => {
    if (!listChanged) return;
    const title = document.getElementById("list-title") ?? document.getElementById("empty-title");
    title?.setAttribute("tabindex", "-1");
    title?.focus();
  }, [listChanged]);

  async function handleSave(values) {
    if (values._id) {
      await updateActivity(values._id, values);
    } else {
      await createActivity(values);
    }
    setFormActivity(null);
    setMessage("");
    await load();
    setListChanged((count) => count + 1);
  }

  async function handleDelete(id) {
    try {
      await deleteActivity(id);
      await load();
      setListChanged((count) => count + 1);
    } catch (error) {
      setMessage(error.message);
    }
  }

  // Scrolls to an activity in the list and highlights it for a moment.
  function handleShowActivity(id) {
    document
      .getElementById(`activity-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    setHighlightedId(id);
  }

  function handleAddForGap(gap) {
    setFormActivity({ type: "other", startMonth: gap.start, endMonth: gap.end });
  }

  return (
    <main className="activities-page">
      <div className="activities-page__header">
        <div>
          <h1 ref={headingRef} tabIndex={-1} className="activities-page__title">
            Jobs &amp; Schools
          </h1>
          <p>
            Every job, school and explained period, with any missing months in the last 10 years
            flagged.
          </p>
          <div role="status" aria-live="polite" aria-atomic="true">
            {announcement && <div className="activities-page__welcome">{announcement}</div>}
          </div>
        </div>
        {status === "ready" && (
          <button
            type="button"
            className="activities-page__add"
            onClick={() => setFormActivity({})}
          >
            + Add activity
          </button>
        )}
      </div>

      {/* Open for a user with no entries yet, closed once they have some. */}
      <HelpSteps
        id="activities-help"
        steps={HELP_STEPS}
        open={status === "ready" && activities.length === 0}
      />

      {status === "ready" && summary && (
        <LifeTimeline
          range={summary.range}
          segments={summary.timeline}
          activities={activities}
          onGapClick={handleAddForGap}
          onActivityClick={handleShowActivity}
        />
      )}

      {message && (
        <p role="alert" className="activities-page__message">
          {message}
        </p>
      )}

      {status === "loading" && (
        <p role="status" className="activities-page__status">
          Loading your history…
        </p>
      )}

      {status === "ready" && (
        <>
          {summary && <GapSummary summary={summary} onAddForGap={handleAddForGap} />}

          {formActivity && (
            <div ref={formRef}>
              <ActivityForm
                key={formActivity._id ?? JSON.stringify(formActivity)}
                initialActivity={formActivity}
                onSave={handleSave}
                onCancel={() => {
                  setFormActivity(null);
                  setListChanged((count) => count + 1);
                }}
              />
            </div>
          )}

          <ActivityList
            activities={activities}
            highlightedId={highlightedId}
            onAdd={() => setFormActivity({})}
            onEdit={setFormActivity}
            onDelete={handleDelete}
          />
        </>
      )}
    </main>
  );
}

// The page takes no props: it loads the signed-in user's activities itself.
ActivitiesPage.propTypes = {};
