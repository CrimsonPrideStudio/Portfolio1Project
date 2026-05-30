"use client";

import { useMemo } from "react";

export default function AdminOverview({ services, projects, inquiries, setActiveTab }) {
  const dashboardStats = useMemo(
    () => [
      {
        label: "Total Services",
        value: services.length,
        gradient: "linear-gradient(135deg, #6E4598 0%, #9B6DD1 100%)",
        glow: "rgba(110, 69, 152, 0.35)",
        icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      },
      {
        label: "Total Projects",
        value: projects.length,
        gradient: "linear-gradient(135deg, #2563EB 0%, #38BDF8 100%)",
        glow: "rgba(37, 99, 235, 0.35)",
        icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
      },
      {
        label: "Total Inquiries",
        value: inquiries.length,
        gradient: "linear-gradient(135deg, #059669 0%, #34D399 100%)",
        glow: "rgba(5, 150, 105, 0.35)",
        icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      },
      {
        label: "Open Leads",
        value: inquiries.filter((item) => item.status === "new").length,
        gradient: "linear-gradient(135deg, #D97706 0%, #FBBF24 100%)",
        glow: "rgba(217, 119, 6, 0.35)",
        icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
      }
    ],
    [inquiries, projects.length, services.length]
  );

  return (
    <>
      <div className="admin-stats">
        {dashboardStats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className="stat-card__icon" style={{ background: stat.gradient, boxShadow: `0 8px 20px ${stat.glow}` }}>
              {stat.icon}
            </div>
            <div className="stat-card__content">
              <span className="stat-label">{stat.label}</span>
              <strong className="stat-value">{stat.value}</strong>
            </div>
            <div className="stat-card__glow" style={{ background: stat.gradient }} />
          </div>
        ))}
      </div>

      <section className="overview-grid">
        <div className="panel overview-inquiries">
          <div className="overview-panel-header">
            <div>
              <h2 className="overview-panel-title">Recent Inquiries</h2>
              <p className="overview-panel-sub">Latest messages from your site</p>
            </div>
            <button type="button" className="overview-see-all" onClick={() => setActiveTab("inquiries")}>
              See all →
            </button>
          </div>
          <div className="inquiry-feed">
            {inquiries.length === 0 ? (
              <p className="overview-empty">No inquiries yet.</p>
            ) : inquiries.slice(0, 5).map((inquiry) => {
              const statusMap = {
                new: { label: "New", cls: "badge--new" },
                contacted: { label: "Contacted", cls: "badge--contacted" },
                "in-progress": { label: "In Progress", cls: "badge--progress" },
                closed: { label: "Closed", cls: "badge--closed" }
              };
              const badge = statusMap[inquiry.status] || { label: inquiry.status, cls: "" };
              const date = inquiry.createdAt ? new Date(inquiry.createdAt) : null;
              const timeStr = date
                ? date.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
                : "—";
              return (
                <div className="inquiry-row" key={inquiry._id}>
                  <div className="inquiry-avatar">
                    {(inquiry.name || "?").charAt(0).toUpperCase()}
                  </div>
                  <div className="inquiry-info">
                    <div className="inquiry-name-row">
                      <strong className="inquiry-name">{inquiry.name}</strong>
                      <span className={`inquiry-badge ${badge.cls}`}>{badge.label}</span>
                    </div>
                    <div className="inquiry-meta">
                      <span className="inquiry-service">{inquiry.service || "General"}</span>
                      <span className="inquiry-dot">·</span>
                      <span className="inquiry-time">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        {timeStr}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="overview-side">
          <div className="panel overview-quick">
            <h2 className="overview-panel-title">System Status</h2>
            <div className="status-list">
              <div className="status-item">
                <span className="status-dot status-dot--green" />
                <div>
                  <strong>Database</strong>
                  <span>MongoDB connected</span>
                </div>
              </div>
              <div className="status-item">
                <span className="status-dot status-dot--green" />
                <div>
                  <strong>File Uploads</strong>
                  <span>Backend storage active</span>
                </div>
              </div>
              <div className="status-item">
                <span className="status-dot status-dot--amber" />
                <div>
                  <strong>Email (SMTP)</strong>
                  <span>Configure in Settings</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
