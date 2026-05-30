"use client";

import { useState } from "react";
import { apiRequest } from "../../lib/api.js";
import { confirmDestructiveAlert, showErrorAlert, showSuccessAlert } from "../../lib/alerts.js";

export default function AdminInquiries({ inquiries, setInquiries }) {
  const [inquiryDateFilter, setInquiryDateFilter] = useState("all");

  async function updateInquiry(id, status) {
    try {
      const response = await apiRequest(`/api/inquiries/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status })
      });
      setInquiries((current) => current.map((item) => (item._id === id ? response.inquiry : item)));
    } catch (error) {
      await showErrorAlert("Could not update inquiry", error.message);
    }
  }

  async function deleteInquiry(id) {
    const confirmation = await confirmDestructiveAlert("Delete this inquiry?", "This action cannot be undone.");
    if (!confirmation.isConfirmed) {
      return;
    }

    try {
      await apiRequest(`/api/inquiries/${id}`, { method: "DELETE" });
      setInquiries((current) => current.filter((item) => item._id !== id));
      await showSuccessAlert("Inquiry deleted", "The inquiry was removed successfully.");
    } catch (error) {
      await showErrorAlert("Could not delete inquiry", error.message);
    }
  }

  return (
    <section className="mgmt-section">
      <div className="mgmt-header">
        <div>
          <h2 className="mgmt-title">Customer Inquiries</h2>
          <p className="mgmt-sub">{inquiries.length} message{inquiries.length !== 1 ? "s" : ""} received</p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="mgmt-filters">
        {[
          { id: "all", label: "All Time" },
          { id: "last-30", label: "Last 30 Days" },
          { id: "this-year", label: "This Year" }
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            className={`mgmt-filter-btn ${inquiryDateFilter === f.id ? "is-active" : ""}`}
            onClick={() => setInquiryDateFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="panel mgmt-table-panel">
        <div className="mgmt-table-shell">
          <table className="mgmt-table">
            <thead>
              <tr>
                <th>Name / Date</th>
                <th>Email</th>
                <th>Service</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inquiries
                .filter((inq) => {
                  if (inquiryDateFilter === "all") return true;
                  if (!inq.createdAt) return false;
                  const inqDate = new Date(inq.createdAt);
                  const now = new Date();
                  if (inquiryDateFilter === "last-30") {
                    const thirtyDaysAgo = new Date();
                    thirtyDaysAgo.setDate(now.getDate() - 30);
                    return inqDate >= thirtyDaysAgo;
                  }
                  if (inquiryDateFilter === "this-year") {
                    return inqDate.getFullYear() === now.getFullYear();
                  }
                  return true;
                })
                .map((inquiry) => {
                  const dateStr = inquiry.createdAt 
                    ? new Date(inquiry.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) 
                    : "Unknown date";
                    
                  return (
                    <tr key={inquiry._id}>
                      <td>
                        <div className="mgmt-name-cell">
                          <span className="mgmt-icon-orb">
                            {(inquiry.name || "?").charAt(0).toUpperCase()}
                          </span>
                          <div>
                            <strong className="mgmt-name">{inquiry.name}</strong>
                            <span className="mgmt-desc">{dateStr}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <a href={`mailto:${inquiry.email}`} className="mgmt-td-client" style={{ textDecoration: "none", color: "#6E4598", fontWeight: 500 }}>
                          {inquiry.email}
                        </a>
                      </td>
                      <td><span className="mgmt-category">{inquiry.service || <span className="mgmt-na">General</span>}</span></td>
                      <td>
                        <select
                          value={inquiry.status}
                          onChange={(event) => updateInquiry(inquiry._id, event.target.value)}
                          className="svc-input"
                          style={{ width: "auto", padding: "6px 12px", fontSize: "0.8rem", height: "auto" }}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="in-progress">In Progress</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                      <td>
                        <div className="mgmt-actions">
                          <a href={`mailto:${inquiry.email}`} className="mgmt-action-btn mgmt-action-edit" title="Email User" style={{ display: "grid", textDecoration: "none" }}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                          </a>
                          <button type="button" className="mgmt-action-btn mgmt-action-delete" title="Delete Inquiry" onClick={() => deleteInquiry(inquiry._id)}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
          {inquiries.length === 0 && (
            <div className="mgmt-empty">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>
              <p>No inquiries found for this filter.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
