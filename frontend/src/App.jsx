import { useEffect, useRef, useState } from "react";
import {
  matchPath,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useNavigationType,
} from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
import LoginForm from "./components/LoginForm.jsx";
import RegisterForm from "./components/RegisterForm.jsx";
import ActivitiesPage from "./pages/ActivitiesPage.jsx";
import AddressesPage from "./pages/AddressesPage.jsx";
import AddressFormPage from "./pages/AddressFormPage.jsx";
import StartPage from "./pages/StartPage.jsx";
import { getMe, logOut } from "./api/authApi.js";
import "./App.css";

const PAGE_TITLES = [
  ["/login", "Log in"],
  ["/register", "Create account"],
  ["/", "Start"],
  ["/addresses", "Addresses"],
  ["/addresses/new", "Add address"],
  ["/addresses/:id/edit", "Edit address"],
  ["/activities", "Jobs & Schools"],
];

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const navigationType = useNavigationType();
  const mainContent = useRef(null);
  const { pathname } = location;

  // Ask the server once whether this browser already has a session.
  useEffect(() => {
    getMe()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  // The title can take the focus only for this moment.
  const focusHeading = () => {
    const heading = mainContent.current.querySelector("h1");
    if (!heading) return;
    heading.setAttribute("tabindex", "-1");
    heading.focus();
    heading.addEventListener("blur", () => heading.removeAttribute("tabindex"), { once: true });
  };

  useEffect(() => {
    const title = PAGE_TITLES.find(([path]) => matchPath(path, pathname))?.[1];
    document.title = title ? `${title} | No Gaps` : "No Gaps";
    // Redirects and the first page keep the focus at the top.
    if (navigationType === "REPLACE" || !mainContent.current) return;
    if (!mainContent.current.contains(document.activeElement)) focusHeading();
  }, [pathname, navigationType]);

  async function handleLogOut() {
    await logOut();
    setUser(null);
    navigate("/login", { state: { notice: "You are logged out." } });
  }

  if (checking) {
    return <p className="app__loading">Loading…</p>;
  }

  // Pages that need a login send visitors to /login instead.
  const loggedIn = (page) => (user ? page : <Navigate to="/login" replace />);

  return (
    <>
      <a
        className="app__skip"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          focusHeading();
        }}
      >
        Skip to main content
      </a>
      <NavBar username={user?.username} onLogOut={handleLogOut} />
      <div id="main-content" className="app__main" ref={mainContent}>
        <Routes>
          <Route path="/" element={loggedIn(<StartPage />)} />
          <Route path="/activities" element={loggedIn(<ActivitiesPage />)} />
          <Route path="/addresses" element={loggedIn(<AddressesPage />)} />
          <Route path="/addresses/new" element={loggedIn(<AddressFormPage />)} />
          <Route path="/addresses/:id/edit" element={loggedIn(<AddressFormPage />)} />
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/" replace />
              ) : (
                <LoginForm
                  notice={location.state?.notice}
                  onLoggedIn={(loggedInUser) => {
                    setUser(loggedInUser);
                    navigate("/");
                  }}
                />
              )
            }
          />
          <Route
            path="/register"
            element={
              <RegisterForm
                onRegistered={(newUser) => {
                  setUser(newUser);
                  // Start, like after a login; the Start page shows the welcome.
                  // replace: the Back button must not show this form to the user who is now logged in.
                  navigate("/", {
                    replace: true,
                    state: { welcome: `Account created. Welcome, ${newUser.username}` },
                  });
                }}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

// App takes no props: it reads the session from the server.
App.propTypes = {};
