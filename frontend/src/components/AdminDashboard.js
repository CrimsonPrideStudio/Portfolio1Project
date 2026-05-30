"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "../lib/api.js";
import { BrandLogo } from "./SiteChrome.js";
import { defaultSiteSettings, normalizeSiteSettings } from "../../../shared/defaultContent.js";

import AdminOverview from "./admin/AdminOverview.js";
import AdminServices from "./admin/AdminServices.js";
import AdminProjects from "./admin/AdminProjects.js";
import AdminInquiries from "./admin/AdminInquiries.js";
import AdminSettings from "./admin/AdminSettings.js";

const tabs = ["overview", "services", "projects", "inquiries", "settings"];

const tabIcons = {
  overview: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  services: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>,
  projects: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>,
  inquiries: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  settings: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
};

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [admin, setAdmin] = useState(null);
  
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [settings, setSettings] = useState(defaultSiteSettings);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  async function loadDashboard() {
    try {
      const [me, serviceRes, projectRes, inquiryRes, settingsRes] = await Promise.all([
        apiRequest("/api/auth/me", { method: "GET" }),
        apiRequest("/api/services", { method: "GET" }),
        apiRequest("/api/projects", { method: "GET" }),
        apiRequest("/api/inquiries", { method: "GET" }),
        apiRequest("/api/settings/admin", { method: "GET" })
      ]);

      setAdmin(me.admin);
      setServices(serviceRes.services || []);
      setProjects(projectRes.projects || []);
      setInquiries(inquiryRes.inquiries || []);
      setSettings(normalizeSiteSettings(settingsRes.settings || defaultSiteSettings));
      
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError(err.message || "Failed to load dashboard");

      if (err?.status === 401 || err?.status === 403) {
        router.replace("/admin/login");
      }
    }
  }

  useEffect(() => {
    loadDashboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function logout() {
    await apiRequest("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  if (loading) {
    return (
      <div className="admin-loading">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-loading">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className={`admin-shell ${sidebarCollapsed ? "is-collapsed" : ""}`}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="admin-sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}
      <aside className={`admin-sidebar panel ${sidebarOpen ? "is-open" : ""}`}>
        <div className="admin-sidebar__brand">
          <BrandLogo
            settings={settings}
            variant={sidebarCollapsed ? "collapsed" : "site"}
            className="brand-mark--light"
          />
          <div className="brand-text">
            <strong>{settings?.shortName || settings?.agencyName || "NewTech"}</strong>
          </div>
          <button className="mobile-close-btn" onClick={() => setSidebarOpen(false)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <nav className="admin-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab-button ${activeTab === tab ? "is-active" : ""}`}
              onClick={() => {
                setActiveTab(tab);
                setSidebarOpen(false);
              }}
            >
              <span className="tab-icon">{tabIcons[tab]}</span>
              <span className="tab-label">{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
            </button>
          ))}
        </nav>

        <button className="button button-secondary logout-button" type="button" onClick={logout}>
          <svg className="logout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          <span className="logout-text">Logout</span>
        </button>
      </aside>

      <main className="admin-content">
        <header className="admin-content__header">
          <div className="admin-header-title">
            <button 
              className="menu-toggle" 
              onClick={() => {
                if (window.innerWidth <= 768) {
                  setSidebarOpen(true);
                } else {
                  setSidebarCollapsed(!sidebarCollapsed);
                }
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </header>

        {activeTab === "overview" && <AdminOverview services={services} projects={projects} inquiries={inquiries} setActiveTab={setActiveTab} />}
        {activeTab === "services" && <AdminServices services={services} setServices={setServices} />}
        {activeTab === "projects" && <AdminProjects projects={projects} setProjects={setProjects} />}
        {activeTab === "inquiries" && <AdminInquiries inquiries={inquiries} setInquiries={setInquiries} />}
        {activeTab === "settings" && <AdminSettings settings={settings} setSettings={setSettings} />}
      </main>
    </div>
  );
}
