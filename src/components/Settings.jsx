import { useContext } from "react";
import { PreferencesContext } from "../context/PreferencesContext";

function Settings() {
  const { theme, setTheme, setUsername } = useContext(PreferencesContext);

  return (
    <div className="card">
      <p className="settings-label">Settings</p>
      <div className="settings-row">
        <input
          className="settings-input"
          placeholder="Enter your username…"
          onChange={(e) => setUsername(e.target.value)}
        />
        <div className="theme-toggle">
          <button
            className={`theme-btn ${theme === "light" ? "active" : ""}`}
            onClick={() => setTheme("light")}
          >
            ☀️ Light
          </button>
          <button
            className={`theme-btn ${theme === "dark" ? "active" : ""}`}
            onClick={() => setTheme("dark")}
          >
            🌙 Dark
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;