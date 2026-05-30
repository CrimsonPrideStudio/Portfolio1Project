"use client";

import { useState } from "react";
import { apiRequest } from "../../lib/api.js";
import { confirmDestructiveAlert, showErrorAlert, showSuccessAlert } from "../../lib/alerts.js";

const initialServiceForm = {
  title: "",
  description: "",
  icon: "01",
  featuresText: "",
  price: "",
  featured: true,
  order: 1
};

function csvToArray(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function AdminServices({ services, setServices }) {
  const [serviceForm, setServiceForm] = useState(initialServiceForm);
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [serviceFilter, setServiceFilter] = useState("all");

  async function saveService(event) {
    event.preventDefault();
    try {
      const payload = {
        ...serviceForm,
        features: csvToArray(serviceForm.featuresText),
        order: Number(serviceForm.order || 0),
        featured: Boolean(serviceForm.featured)
      };

      const route = editingServiceId ? `/api/services/${editingServiceId}` : "/api/services";
      const method = editingServiceId ? "PUT" : "POST";
      const response = await apiRequest(route, {
        method,
        body: JSON.stringify(payload)
      });

      const nextServices = editingServiceId
        ? services.map((service) => (service._id === editingServiceId ? response.service : service))
        : [response.service, ...services];

      setServices(nextServices);
      setServiceForm(initialServiceForm);
      setEditingServiceId(null);
      setServiceModalOpen(false);
      await showSuccessAlert("Service saved", "The service has been updated successfully.");
    } catch (error) {
      await showErrorAlert("Could not save service", error.message);
    }
  }

  function editService(service) {
    setEditingServiceId(service._id);
    setServiceForm({
      title: service.title || "",
      description: service.description || "",
      icon: service.icon || "01",
      featuresText: (service.features || []).join(", "),
      price: service.price || "",
      featured: Boolean(service.featured),
      order: service.order || 1
    });
    setServiceModalOpen(true);
  }

  async function deleteService(id) {
    const confirmation = await confirmDestructiveAlert("Delete this service?", "This action cannot be undone.");
    if (!confirmation.isConfirmed) {
      return;
    }

    try {
      await apiRequest(`/api/services/${id}`, { method: "DELETE" });
      setServices(services.filter((service) => service._id !== id));
      await showSuccessAlert("Service deleted", "The service was removed from the site.");
    } catch (error) {
      await showErrorAlert("Could not delete service", error.message);
    }
  }

  return (
    <section className="mgmt-section">
      {/* Page header */}
      <div className="mgmt-header">
        <div>
          <h2 className="mgmt-title">Manage Services</h2>
          <p className="mgmt-sub">{services.length} service{services.length !== 1 ? "s" : ""} total</p>
        </div>
        <button
          type="button"
          className="mgmt-create-btn"
          onClick={() => {
            setServiceForm(initialServiceForm);
            setEditingServiceId(null);
            setServiceModalOpen(true);
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Create Service
        </button>
      </div>

      {/* Filter bar */}
      <div className="mgmt-filters">
        {["all", "featured", "standard"].map((f) => (
          <button
            key={f}
            type="button"
            className={`mgmt-filter-btn ${serviceFilter === f ? "is-active" : ""}`}
            onClick={() => setServiceFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="panel mgmt-table-panel">
        <div className="mgmt-table-shell">
          <table className="mgmt-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Service Name</th>
                <th>Price</th>
                <th>Featured</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services
                .filter((s) =>
                  serviceFilter === "all" ? true :
                  serviceFilter === "featured" ? s.featured :
                  !s.featured
                )
                .map((service, idx) => (
                  <tr key={service._id}>
                    <td className="mgmt-td-num">{idx + 1}</td>
                    <td>
                      <div className="mgmt-name-cell">
                        <span className="mgmt-icon-orb">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                        </span>
                        <div>
                          <strong className="mgmt-name">{service.title}</strong>
                          <span className="mgmt-desc">{service.description?.slice(0, 60)}{service.description?.length > 60 ? "…" : ""}</span>
                        </div>
                      </div>
                    </td>
                    <td className="mgmt-td-price">{service.price || <span className="mgmt-na">—</span>}</td>
                    <td>
                      <span className={`mgmt-badge ${service.featured ? "mgmt-badge--yes" : "mgmt-badge--no"}`}>
                        {service.featured ? "Featured" : "Standard"}
                      </span>
                    </td>
                    <td className="mgmt-td-order">{service.order}</td>
                    <td>
                      <div className="mgmt-actions">
                        <button type="button" className="mgmt-action-btn mgmt-action-edit" title="Edit" onClick={() => editService(service)}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                        <button type="button" className="mgmt-action-btn mgmt-action-delete" title="Delete" onClick={() => deleteService(service._id)}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          {services.length === 0 && (
            <div className="mgmt-empty">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 13h4"/></svg>
              <p>No services yet. Click <strong>Create Service</strong> to add one.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {serviceModalOpen && (
        <div className="svc-modal-overlay" onClick={() => { setServiceModalOpen(false); setEditingServiceId(null); setServiceForm(initialServiceForm); }}>
          <div className="svc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="svc-modal-header">
              <h3>{editingServiceId ? "Edit Service" : "Create Service"}</h3>
              <button type="button" className="svc-modal-close" onClick={() => { setServiceModalOpen(false); setEditingServiceId(null); setServiceForm(initialServiceForm); }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <form className="svc-modal-form" onSubmit={saveService}>
              <label className="svc-label">
                <span>Title *</span>
                <input
                  className="svc-input"
                  required
                  placeholder="e.g. Web App Development"
                  value={serviceForm.title}
                  onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                />
              </label>
              <label className="svc-label">
                <span>Description *</span>
                <textarea
                  className="svc-input"
                  required
                  rows={4}
                  placeholder="Describe this service…"
                  value={serviceForm.description}
                  onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                />
              </label>
              <div className="svc-row">
                <label className="svc-label">
                  <span>Icon</span>
                  <input
                    className="svc-input"
                    placeholder="01"
                    value={serviceForm.icon}
                    onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                  />
                </label>
                <label className="svc-label">
                  <span>Price</span>
                  <input
                    className="svc-input"
                    placeholder="e.g. $1,200"
                    value={serviceForm.price}
                    onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })}
                  />
                </label>
              </div>
              <label className="svc-label">
                <span>Features <em>(comma separated)</em></span>
                <input
                  className="svc-input"
                  placeholder="Responsive, SEO, Fast delivery"
                  value={serviceForm.featuresText}
                  onChange={(e) => setServiceForm({ ...serviceForm, featuresText: e.target.value })}
                />
              </label>
              <div className="svc-row">
                <label className="svc-label">
                  <span>Order</span>
                  <input
                    className="svc-input"
                    type="number"
                    value={serviceForm.order}
                    onChange={(e) => setServiceForm({ ...serviceForm, order: e.target.value })}
                  />
                </label>
                <label className="svc-label">
                  <span>Featured</span>
                  <select
                    className="svc-input"
                    value={serviceForm.featured ? "true" : "false"}
                    onChange={(e) => setServiceForm({ ...serviceForm, featured: e.target.value === "true" })}
                  >
                    <option value="true">Yes — Featured</option>
                    <option value="false">No — Standard</option>
                  </select>
                </label>
              </div>
              <div className="svc-modal-footer">
                <button type="button" className="svc-cancel" onClick={() => { setServiceModalOpen(false); setEditingServiceId(null); setServiceForm(initialServiceForm); }}>Cancel</button>
                <button type="submit" className="svc-submit">
                  {editingServiceId ? "Update Service" : "Create Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
