import { useContext } from "react";
import { PreferencesContext } from "../context/PreferencesContext";

function Header() {
  const { theme, username } = useContext(PreferencesContext);

  const initial = username ? username.charAt(0).toUpperCase() : "?";

  return (
    <div className="card header-card">
      <div className="header-avatar">{initial}</div>
      <div className="header-info">
        <h2>Welcome, {username || "Student"}</h2>
        <p>
          Active theme:&nbsp;
          <span className="theme-badge">
            {theme === "dark" ? "🌙" : "☀️"} {theme}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Header;