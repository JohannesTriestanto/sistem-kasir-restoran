"use client";

import "./header.css";

export default function AppHeader({
  title = "Dashboard",
}) {
  const today = new Date().toLocaleDateString(
    "id-ID",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <header className="app-header">
      <div className="app-header-left">
        <h1 className="app-header-title">
          {title}
        </h1>

        <p className="app-header-date">
          {today}
        </p>
      </div>

      <div className="app-header-user">
        <div className="app-header-avatar">
          K
        </div>

        <div className="app-header-user-info">
          <span className="app-header-user-name">
            Kasir
          </span>

          <span className="app-header-user-role">
            Restaurant POS
          </span>
        </div>
      </div>
    </header>
  );
}