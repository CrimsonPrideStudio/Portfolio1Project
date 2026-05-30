"use client";

import { useState } from "react";
import { apiRequest, uploadFile } from "../../lib/api.js";
import { confirmDestructiveAlert, showErrorAlert, showSuccessAlert } from "../../lib/alerts.js";
import MediaRenderer from "../MediaRenderer.js";

const initialProjectForm = {
  title: "",
  category: "",
  client: "",
  summary: "",
  description: "",
  stackText: "",
  resultsText: "",
  featured: true,
  order: 1,
  link: "",
  coverImage: "",
  images: []
};

function csvToArray(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function AdminProjects({ projects, setProjects }) {
  const [projectForm, setProjectForm] = useState(initialProjectForm);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("all");
  const [galleryUploadBusy, setGalleryUploadBusy] = useState(false);
  const [coverUploadBusy, setCoverUploadBusy] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function saveProject(event) {
    event.preventDefault();
    try {
      const payload = {
        ...projectForm,
        stack: csvToArray(projectForm.stackText),
        results: csvToArray(projectForm.resultsText),
        order: Number(projectForm.order || 0),
        featured: Boolean(projectForm.featured)
      };

      const route = editingProjectId ? `/api/projects/${editingProjectId}` : "/api/projects";
      const method = editingProjectId ? "PUT" : "POST";
      const response = await apiRequest(route, {
        method,
        body: JSON.stringify(payload)
      });

      const nextProjects = editingProjectId
        ? projects.map((project) => (project._id === editingProjectId ? response.project : project))
        : [response.project, ...projects];

      setProjects(nextProjects);
      setProjectForm(initialProjectForm);
      setEditingProjectId(null);
      setProjectModalOpen(false);
      await showSuccessAlert("Project saved", "The project has been updated successfully.");
    } catch (error) {
      await showErrorAlert("Could not save project", error.message);
    }
  }

  function editProject(project) {
    setEditingProjectId(project._id);
    setProjectForm({
      title: project.title || "",
      category: project.category || "",
      client: project.client || "",
      summary: project.summary || "",
      description: project.description || "",
      stackText: (project.stack || []).join(", "),
      resultsText: (project.results || []).join(", "),
      featured: Boolean(project.featured),
      order: project.order || 1,
      link: project.link || "",
      coverImage: project.coverImage || "",
      images: project.images || []
    });
    setProjectModalOpen(true);
  }

  async function deleteProject(id) {
    const confirmation = await confirmDestructiveAlert("Delete this project?", "This action cannot be undone.");
    if (!confirmation.isConfirmed) {
      return;
    }

    try {
      await apiRequest(`/api/projects/${id}`, { method: "DELETE" });
      setProjects(projects.filter((project) => project._id !== id));
      await showSuccessAlert("Project deleted", "The project was removed from the site.");
    } catch (error) {
      await showErrorAlert("Could not delete project", error.message);
    }
  }

  function updateProjectImageField(index, field, value) {
    setProjectForm((current) => {
      const nextImages = [...current.images];
      nextImages[index] = { ...nextImages[index], [field]: value };
      return { ...current, images: nextImages };
    });
  }

  function addGalleryImageFromUrl() {
    setProjectForm((current) => ({
      ...current,
      images: [...current.images, { url: "", alt: "", caption: "" }]
    }));
  }

  async function uploadCover(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError("");
    setCoverUploadBusy(true);
    try {
      const uploaded = await uploadFile(file);
      setProjectForm((current) => ({ ...current, coverImage: uploaded.url }));
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setCoverUploadBusy(false);
      event.target.value = "";
    }
  }

  async function uploadGalleryFiles(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setUploadError("");
    setGalleryUploadBusy(true);

    try {
      const uploadedFiles = await Promise.all(files.map((file) => uploadFile(file)));
      setProjectForm((current) => ({
        ...current,
        images: [
          ...current.images,
          ...uploadedFiles.map((file) => ({ url: file.url, alt: file.originalName, caption: "" }))
        ]
      }));
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setGalleryUploadBusy(false);
      event.target.value = "";
    }
  }

  function removeGalleryImage(index) {
    setProjectForm((current) => ({
      ...current,
      images: current.images.filter((_, imageIndex) => imageIndex !== index)
    }));
  }

  return (
    <section className="mgmt-section">
      <div className="mgmt-header">
        <div>
          <h2 className="mgmt-title">Manage Projects</h2>
          <p className="mgmt-sub">{projects.length} project{projects.length !== 1 ? "s" : ""} total</p>
        </div>
        <button
          type="button"
          className="mgmt-create-btn"
          onClick={() => {
            setProjectForm(initialProjectForm);
            setEditingProjectId(null);
            setProjectModalOpen(true);
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Create Project
        </button>
      </div>

      <div className="mgmt-filters">
        {["all", "featured", "standard"].map((f) => (
          <button
            key={f}
            type="button"
            className={`mgmt-filter-btn ${projectFilter === f ? "is-active" : ""}`}
            onClick={() => setProjectFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="panel mgmt-table-panel">
        <div className="mgmt-table-shell">
          <table className="mgmt-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Project</th>
                <th>Category</th>
                <th>Client</th>
                <th>Stack</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects
                .filter((p) =>
                  projectFilter === "all" ? true :
                  projectFilter === "featured" ? p.featured :
                  !p.featured
                )
                .map((project, idx) => (
                  <tr key={project._id}>
                    <td className="mgmt-td-num">{idx + 1}</td>
                    <td>
                      <div className="mgmt-name-cell">
                        {project.coverImage ? (
                        <MediaRenderer src={project.coverImage} alt={project.title} className="mgmt-thumb" />
                        ) : (
                          <span className="mgmt-icon-orb">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
                          </span>
                        )}
                        <div>
                          <strong className="mgmt-name">{project.title}</strong>
                          <span className="mgmt-desc">{project.summary?.slice(0, 55)}{project.summary?.length > 55 ? "…" : ""}</span>
                        </div>
                      </div>
                    </td>
                    <td><span className="mgmt-category">{project.category || <span className="mgmt-na">—</span>}</span></td>
                    <td className="mgmt-td-client">{project.client || <span className="mgmt-na">—</span>}</td>
                    <td>
                      <div className="mgmt-chips">
                        {(project.stack || []).slice(0, 3).map((s) => (
                          <span className="mgmt-chip" key={s}>{s}</span>
                        ))}
                        {(project.stack || []).length > 3 && (
                          <span className="mgmt-chip mgmt-chip--more">+{project.stack.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`mgmt-badge ${project.featured ? "mgmt-badge--yes" : "mgmt-badge--no"}`}>
                        {project.featured ? "Featured" : "Standard"}
                      </span>
                    </td>
                    <td>
                      <div className="mgmt-actions">
                        <button type="button" className="mgmt-action-btn mgmt-action-edit" title="Edit" onClick={() => editProject(project)}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                        <button type="button" className="mgmt-action-btn mgmt-action-delete" title="Delete" onClick={() => deleteProject(project._id)}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          {projects.length === 0 && (
            <div className="mgmt-empty">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
              <p>No projects yet. Click <strong>Create Project</strong> to add one.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {projectModalOpen && (
        <div className="svc-modal-overlay" onClick={() => { setProjectModalOpen(false); setEditingProjectId(null); setProjectForm(initialProjectForm); }}>
          <div className="svc-modal proj-modal" onClick={(e) => e.stopPropagation()}>
            <div className="svc-modal-header">
              <h3>{editingProjectId ? "Edit Project" : "Create Project"}</h3>
              <button type="button" className="svc-modal-close" onClick={() => { setProjectModalOpen(false); setEditingProjectId(null); setProjectForm(initialProjectForm); }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <form className="svc-modal-form proj-modal-form" onSubmit={saveProject}>
              <label className="svc-label">
                <span>Title *</span>
                <input className="svc-input" required placeholder="e.g. E-Commerce Platform" value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} />
              </label>

              <div className="svc-row">
                <label className="svc-label">
                  <span>Category</span>
                  <input className="svc-input" placeholder="e.g. Web App" value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })} />
                </label>
                <label className="svc-label">
                  <span>Client</span>
                  <input className="svc-input" placeholder="Client name" value={projectForm.client} onChange={(e) => setProjectForm({ ...projectForm, client: e.target.value })} />
                </label>
              </div>

              <label className="svc-label">
                <span>Summary *</span>
                <textarea className="svc-input" required rows={2} placeholder="One-line project summary…" value={projectForm.summary} onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })} />
              </label>

              <label className="svc-label">
                <span>Description *</span>
                <textarea className="svc-input" required rows={4} placeholder="Full project description…" value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} />
              </label>

              <div className="svc-row">
                <label className="svc-label">
                  <span>Stack <em>(comma separated)</em></span>
                  <input className="svc-input" placeholder="React, Node.js, MongoDB" value={projectForm.stackText} onChange={(e) => setProjectForm({ ...projectForm, stackText: e.target.value })} />
                </label>
                <label className="svc-label">
                  <span>Results <em>(comma separated)</em></span>
                  <input className="svc-input" placeholder="2x traffic, 50% faster" value={projectForm.resultsText} onChange={(e) => setProjectForm({ ...projectForm, resultsText: e.target.value })} />
                </label>
              </div>

              <div className="svc-row">
                <label className="svc-label">
                  <span>Live Link</span>
                  <input className="svc-input" placeholder="https://…" value={projectForm.link} onChange={(e) => setProjectForm({ ...projectForm, link: e.target.value })} />
                </label>
                <label className="svc-label">
                  <span>Cover Image URL</span>
                  <input className="svc-input" placeholder="https://… or /uploads/…" value={projectForm.coverImage} onChange={(e) => setProjectForm({ ...projectForm, coverImage: e.target.value })} />
                </label>
              </div>

              <div className="proj-upload-row">
                <label className="svc-label proj-upload-label">
                  <span>Upload Cover</span>
                  <input type="file" accept="image/*,video/*" onChange={uploadCover} className="svc-file-input" />
                </label>
                <label className="svc-label proj-upload-label">
                  <span>Upload Gallery Images</span>
                  <input type="file" accept="image/*,video/*" multiple onChange={uploadGalleryFiles} className="svc-file-input" />
                </label>
              </div>
              {(coverUploadBusy || galleryUploadBusy || uploadError) && (
                <p className="proj-upload-hint">
                  {coverUploadBusy ? "Uploading cover…" : null}
                  {galleryUploadBusy ? "Uploading gallery…" : null}
                  {uploadError || null}
                </p>
              )}

              {projectForm.images.length > 0 && (
                <div className="proj-gallery-grid">
                  {projectForm.images.map((image, index) => (
                    <div className="proj-gallery-card" key={`${image.url || "draft"}-${index}`}>
                      {image.url ? (
                        <MediaRenderer src={image.url} alt={image.alt || ""} className="proj-gallery-thumb" />
                      ) : (
                        <div className="proj-gallery-placeholder">No image</div>
                      )}
                      <input className="svc-input" placeholder="Alt text" value={image.alt} onChange={(e) => updateProjectImageField(index, "alt", e.target.value)} />
                      <input className="svc-input" placeholder="Caption" value={image.caption} onChange={(e) => updateProjectImageField(index, "caption", e.target.value)} />
                      <button type="button" className="proj-gallery-remove" onClick={() => removeGalleryImage(index)}>Remove</button>
                    </div>
                  ))}
                </div>
              )}
              <button type="button" className="svc-cancel" style={{ alignSelf: "flex-start" }} onClick={addGalleryImageFromUrl}>+ Add gallery image URL</button>

              <div className="svc-row">
                <label className="svc-label">
                  <span>Order</span>
                  <input className="svc-input" type="number" value={projectForm.order} onChange={(e) => setProjectForm({ ...projectForm, order: e.target.value })} />
                </label>
                <label className="svc-label">
                  <span>Featured</span>
                  <select className="svc-input" value={projectForm.featured ? "true" : "false"} onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.value === "true" })}>
                    <option value="true">Yes — Featured</option>
                    <option value="false">No — Standard</option>
                  </select>
                </label>
              </div>

              <div className="svc-modal-footer">
                <button type="button" className="svc-cancel" onClick={() => { setProjectModalOpen(false); setEditingProjectId(null); setProjectForm(initialProjectForm); }}>Cancel</button>
                <button type="submit" className="svc-submit">
                  {editingProjectId ? "Update Project" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
