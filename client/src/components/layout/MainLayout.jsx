"use client";

import "./layout.css";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";

export default function MainLayout({
  children,
  title,
}) {
  return (
    <div className="layout-wrapper">
      <AppSidebar />

      <div className="layout-main">
        <AppHeader title={title} />

        <main className="layout-content">
          {children}
        </main>
      </div>
    </div>
  );
}