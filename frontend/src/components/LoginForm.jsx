import { useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { logIn } from "../api/authApi.js";
import "./LoginForm.css";

export default function LoginForm({ notice, onLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const passwordBox = useRef(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      const user = await logIn(username.trim(), password);
      onLoggedIn(user);
    } catch (loginError) {
      setError(loginError.message);
      setSending(false);
      // The disabled button lost the focus.
      passwordBox.current.focus();
    }
  }

  return (
    <main className="login">
      <div className="login__intro">
        <h1>Log in</h1>
        <p>
          Long forms such as a rental or visa form ask for every home address, job and school of the
          past years. No Gaps keeps them in one place and shows you the months that are missing.
        </p>
      </div>

      <form className="login__card" onSubmit={handleSubmit}>
        {notice && !error && (
          <p role="status" className="login__notice">
            {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="login__alert">
            {error}
          </p>
        )}

        <div className="login__field">
          <label htmlFor="login-username">Username</label>
          <input
            id="login-username"
            name="username"
            type="text"
            autoComplete="username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="login__field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            ref={passwordBox}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <label className="login__show">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(e) => setShowPassword(e.target.checked)}
          />
          <span>Show password</span>
        </label>

        <button type="submit" className="login__submit" disabled={sending}>
          {sending ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="login__register">
        New here? <Link to="/register">Create an account</Link>
      </p>
    </main>
  );
}

LoginForm.propTypes = {
  notice: PropTypes.string,
  onLoggedIn: PropTypes.func.isRequired,
};
