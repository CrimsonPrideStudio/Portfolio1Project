"use client";

import { useEffect, useState } from "react";
import { apiRequest, uploadFile } from "../../lib/api.js";
import { showErrorAlert, showSuccessAlert } from "../../lib/alerts.js";
import MediaRenderer from "../MediaRenderer.js";
import { defaultSiteSettings, normalizeSiteSettings } from "../../../../shared/defaultContent.js";

const settingsSections = [
  { id: "site-setting", label: "Site setting" },
  { id: "tech-setting", label: "Tech setting" },
  { id: "site-logo-setting", label: "Site logo setting" },
  { id: "email-setting", label: "Email setting" }
];

function buildSettingsPayload(section, form) {
  switch (section) {
    case "site-setting":
      return {
        agencyName: form.agencyName || "",
        shortName: form.shortName || "",
        tagline: form.tagline || "",
        heroKicker: form.heroKicker || "",
        description: form.description || "",
        contactEmail: form.contactEmail || "",
        contactPhone: form.contactPhone || "",
        address: form.address || "",
        primaryCta: form.primaryCta || "",
        secondaryCta: form.secondaryCta || "",
        footerNote: form.footerNote || "",
        socials: {
          linkedin: form.socials?.linkedin || "",
          github: form.socials?.github || "",
          instagram: form.socials?.instagram || ""
        }
      };
    case "tech-setting":
      return {
        techLogos: form.techLogos || []
      };
    case "site-logo-setting":
      return {
        siteLogo: form.siteLogo || { url: "", alt: "" },
        sidebarCollapsedLogo: form.sidebarCollapsedLogo || { url: "", alt: "" },
        favicon: form.favicon || { url: "", alt: "" }
      };
    case "email-setting":
      return {
        smtpHost: form.smtpHost || "",
        smtpPort: Number(form.smtpPort || 0),
        smtpUser: form.smtpUser || "",
        smtpPass: form.smtpPass || "",
        mailFrom: form.mailFrom || "",
        inquiryTo: form.inquiryTo || ""
      };
    default:
      return {};
  }
}

function getSettingsAlertCopy(section) {
  switch (section) {
    case "site-setting":
      return { title: "Site details saved", text: "Public content has been updated successfully." };
    case "tech-setting":
      return { title: "Tech logos saved", text: "Your technology logos are now up to date." };
    case "site-logo-setting":
      return { title: "Brand assets saved", text: "Logo and favicon changes are now live." };
    case "email-setting":
      return { title: "SMTP settings saved", text: "Email delivery settings were updated successfully." };
    default:
      return { title: "Settings saved", text: "Your changes were saved successfully." };
  }
}

function getSettingsSectionName(section) {
  switch (section) {
    case "site-setting": return "site details";
    case "tech-setting": return "tech logos";
    case "site-logo-setting": return "brand assets";
    case "email-setting": return "SMTP settings";
    default: return "settings";
  }
}

export default function AdminSettings({ settings, setSettings }) {
  const [activeSettingsSection, setActiveSettingsSection] = useState("site-setting");
  const [settingsForm, setSettingsForm] = useState(settings || defaultSiteSettings);
  const [brandingUploadBusy, setBrandingUploadBusy] = useState("");
  const [techLogosUploadBusy, setTechLogosUploadBusy] = useState(false);
  const [uploadError, setUploadError] = useState("");

  // Sync if settings prop changes from outside
  useEffect(() => {
    setSettingsForm(settings || defaultSiteSettings);
  }, [settings]);

  function updateLogoAsset(field, key, value) {
    setSettingsForm((current) => ({
      ...current,
      [field]: {
        ...(current[field] || {}),
        [key]: value
      }
    }));
  }

  async function uploadLogoAsset(field, label, event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setBrandingUploadBusy(field);

    try {
      const uploaded = await uploadFile(file);
      setSettingsForm((current) => ({
        ...current,
        [field]: {
          url: uploaded.url,
          alt: label
        }
      }));
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setBrandingUploadBusy("");
      event.target.value = "";
    }
  }

  function updateTechLogoField(index, field, value) {
    setSettingsForm((current) => {
      const nextLogos = [...(current.techLogos || [])];
      nextLogos[index] = { ...nextLogos[index], [field]: value };
      return { ...current, techLogos: nextLogos };
    });
  }

  function addTechLogoFromUrl() {
    setSettingsForm((current) => ({
      ...current,
      techLogos: [...(current.techLogos || []), { url: "", alt: "" }]
    }));
  }

  async function uploadTechLogoFiles(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setUploadError("");
    setTechLogosUploadBusy(true);

    try {
      const uploadedFiles = await Promise.all(files.map((file) => uploadFile(file)));
      setSettingsForm((current) => ({
        ...current,
        techLogos: [
          ...(current.techLogos || []),
          ...uploadedFiles.map((file) => ({ url: file.url, alt: file.originalName }))
        ]
      }));
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setTechLogosUploadBusy(false);
      event.target.value = "";
    }
  }

  function removeTechLogo(index) {
    setSettingsForm((current) => ({
      ...current,
      techLogos: (current.techLogos || []).filter((_, imageIndex) => imageIndex !== index)
    }));
  }

  async function saveSettings(event) {
    event.preventDefault();

    const payload = buildSettingsPayload(activeSettingsSection, settingsForm);
    try {
      const response = await apiRequest("/api/settings", {
        method: "PUT",
        body: JSON.stringify(payload)
      });
      const nextSettings = normalizeSiteSettings(response.settings || defaultSiteSettings);
      setSettings(nextSettings);
      setSettingsForm(nextSettings);

      const alertCopy = getSettingsAlertCopy(activeSettingsSection);
      await showSuccessAlert(alertCopy.title, alertCopy.text);
    } catch (error) {
      await showErrorAlert(`Could not save ${getSettingsSectionName(activeSettingsSection)}`, error.message);
    }
  }

  return (
    <section className="mgmt-section">
      <div className="mgmt-header" style={{ marginBottom: "0px" }}>
        <div>
          <h2 className="mgmt-title">Site Settings</h2>
          <p className="mgmt-sub">Manage your public content, branding, and system configuration</p>
        </div>
      </div>

      <div className="settings-layout panel" style={{ padding: 0, display: "flex", overflow: "hidden", minHeight: "600px" }}>
        
        {/* Settings Sidebar */}
        <div className="settings-sidebar" style={{ width: "240px", borderRight: "1px solid #E5E7EB", background: "#F9FAFB", padding: "24px 0" }}>
          {settingsSections.map((section) => (
            <button
              key={section.id}
              type="button"
              className={`settings-nav-btn ${activeSettingsSection === section.id ? "is-active" : ""}`}
              onClick={() => setActiveSettingsSection(section.id)}
            >
              {section.label}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="settings-content" style={{ flex: 1, padding: "32px", overflowY: "auto", background: "#fff" }}>
          <form id="settings-form" className="svc-modal-form" style={{ padding: 0, gap: "24px" }} onSubmit={saveSettings}>
            
            {activeSettingsSection === "site-setting" && (
              <div className="settings-panel-section">
                <h3 className="settings-section-title">Site details</h3>
                <div className="svc-row">
                  <label className="svc-label">
                    <span>Agency Name</span>
                    <input className="svc-input" value={settingsForm.agencyName || ""} onChange={(e) => setSettingsForm({ ...settingsForm, agencyName: e.target.value })} />
                  </label>
                  <label className="svc-label">
                    <span>Short Name</span>
                    <input className="svc-input" value={settingsForm.shortName || ""} onChange={(e) => setSettingsForm({ ...settingsForm, shortName: e.target.value })} />
                  </label>
                </div>
                <label className="svc-label">
                  <span>Tagline</span>
                  <input className="svc-input" value={settingsForm.tagline || ""} onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })} />
                </label>
                <label className="svc-label">
                  <span>Hero Kicker</span>
                  <input className="svc-input" value={settingsForm.heroKicker || ""} onChange={(e) => setSettingsForm({ ...settingsForm, heroKicker: e.target.value })} />
                </label>
                <label className="svc-label">
                  <span>Description</span>
                  <textarea className="svc-input" rows={4} value={settingsForm.description || ""} onChange={(e) => setSettingsForm({ ...settingsForm, description: e.target.value })} />
                </label>
                <div className="svc-row">
                  <label className="svc-label">
                    <span>Contact Email</span>
                    <input className="svc-input" value={settingsForm.contactEmail || ""} onChange={(e) => setSettingsForm({ ...settingsForm, contactEmail: e.target.value })} />
                  </label>
                  <label className="svc-label">
                    <span>Contact Phone</span>
                    <input className="svc-input" value={settingsForm.contactPhone || ""} onChange={(e) => setSettingsForm({ ...settingsForm, contactPhone: e.target.value })} />
                  </label>
                </div>
                <label className="svc-label">
                  <span>Address</span>
                  <input className="svc-input" value={settingsForm.address || ""} onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })} />
                </label>
                <div className="svc-row">
                  <label className="svc-label">
                    <span>Primary CTA</span>
                    <input className="svc-input" value={settingsForm.primaryCta || ""} onChange={(e) => setSettingsForm({ ...settingsForm, primaryCta: e.target.value })} />
                  </label>
                  <label className="svc-label">
                    <span>Secondary CTA</span>
                    <input className="svc-input" value={settingsForm.secondaryCta || ""} onChange={(e) => setSettingsForm({ ...settingsForm, secondaryCta: e.target.value })} />
                  </label>
                </div>
                <label className="svc-label">
                  <span>Footer Note</span>
                  <input className="svc-input" value={settingsForm.footerNote || ""} onChange={(e) => setSettingsForm({ ...settingsForm, footerNote: e.target.value })} />
                </label>
                <div className="svc-row">
                  <label className="svc-label">
                    <span>LinkedIn</span>
                    <input className="svc-input" value={settingsForm.socials?.linkedin || ""} onChange={(e) => setSettingsForm({ ...settingsForm, socials: { ...(settingsForm.socials || {}), linkedin: e.target.value } })} />
                  </label>
                  <label className="svc-label">
                    <span>GitHub</span>
                    <input className="svc-input" value={settingsForm.socials?.github || ""} onChange={(e) => setSettingsForm({ ...settingsForm, socials: { ...(settingsForm.socials || {}), github: e.target.value } })} />
                  </label>
                </div>
                <label className="svc-label">
                  <span>Instagram</span>
                  <input className="svc-input" value={settingsForm.socials?.instagram || ""} onChange={(e) => setSettingsForm({ ...settingsForm, socials: { ...(settingsForm.socials || {}), instagram: e.target.value } })} />
                </label>
                <div className="settings-panel-footer" style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #E5E7EB", display: "flex", justifyContent: "flex-end" }}>
                  <button type="submit" className="svc-submit">Save Site Details</button>
                </div>
              </div>
            )}

            {activeSettingsSection === "tech-setting" && (
              <div className="settings-panel-section">
                <h3 className="settings-section-title">Tech Logos</h3>
                <p className="settings-hint">Upload or manage technologies you work with. These appear in your hero/about sections.</p>
                <div className="proj-upload-row">
                  <label className="svc-label proj-upload-label">
                    <span>Upload Tech Logos</span>
                    <input type="file" accept="image/*,video/*" multiple onChange={uploadTechLogoFiles} className="svc-file-input" />
                  </label>
                </div>
                {techLogosUploadBusy && <p className="proj-upload-hint">Uploading tech logos…</p>}
                {uploadError && <p className="proj-upload-hint">{uploadError}</p>}
                
                <div className="proj-gallery-grid">
                  {(settingsForm.techLogos || []).map((logo, index) => (
                    <div className="proj-gallery-card" key={`tech-${index}`}>
                      {logo.url ? (
                        <MediaRenderer
                          src={logo.url}
                          alt={logo.alt || ""}
                          className="proj-gallery-thumb"
                          style={{ objectFit: "contain", background: "#fff", padding: "10px" }}
                        />
                      ) : (
                        <div className="proj-gallery-placeholder">No logo</div>
                      )}
                      <input className="svc-input" placeholder="Alt Text" value={logo.alt} onChange={(e) => updateTechLogoField(index, "alt", e.target.value)} />
                      <button type="button" className="proj-gallery-remove" onClick={() => removeTechLogo(index)}>Remove</button>
                    </div>
                  ))}
                </div>
                <button type="button" className="svc-cancel" style={{ alignSelf: "flex-start" }} onClick={addTechLogoFromUrl}>+ Add logo manual URL</button>
                <div className="settings-panel-footer" style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #E5E7EB", display: "flex", justifyContent: "flex-end" }}>
                  <button type="submit" className="svc-submit">Save Tech Logos</button>
                </div>
              </div>
            )}

            {activeSettingsSection === "site-logo-setting" && (
              <div className="settings-panel-section">
                <h3 className="settings-section-title">Branded Assets</h3>
                
                <div className="settings-branding-grid">
                  {[
                    { field: "siteLogo", label: "Main Logo", accept: "image/*" },
                    { field: "sidebarCollapsedLogo", label: "Sidebar Collapsed Logo", accept: "image/*" },
                    { field: "favicon", label: "Favicon", accept: "image/*,.ico" }
                  ].map((asset) => (
                    <div className="branding-upload-card" key={asset.field}>
                      <label className="svc-label proj-upload-label">
                        <span>{asset.label}</span>
                        <input type="file" accept={asset.accept} onChange={(e) => uploadLogoAsset(asset.field, asset.label, e)} className="svc-file-input" />
                      </label>
                      <label className="svc-label" style={{ marginTop: "12px" }}>
                        <span>URL</span>
                        <input className="svc-input" value={settingsForm[asset.field]?.url || ""} onChange={(e) => updateLogoAsset(asset.field, "url", e.target.value)} />
                      </label>
                      {settingsForm[asset.field]?.url && (
                        <MediaRenderer
                          src={settingsForm[asset.field].url}
                          alt={`${asset.label} preview`}
                          className="branding-preview"
                          style={asset.field === "favicon"
                            ? {
                                width: "48px",
                                height: "48px",
                                objectFit: "contain",
                                background: "#f3f4f6",
                                padding: "4px",
                                borderRadius: "8px",
                                marginTop: "12px"
                              }
                            : {
                                width: "100%",
                                height: "80px",
                                objectFit: "contain",
                                background: "#f3f4f6",
                                padding: "12px",
                                borderRadius: "8px",
                                marginTop: "12px"
                              }}
                        />
                      )}
                      <p className="hint" style={{ marginTop: "4px", fontSize: "0.75rem", color: "#6b7280" }}>
                        {brandingUploadBusy === asset.field ? `Uploading ${asset.label.toLowerCase()}...` : ""}
                      </p>
                    </div>
                  ))}
                </div>
                
                {uploadError && <p className="proj-upload-hint">{uploadError}</p>}
                <div className="settings-panel-footer" style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #E5E7EB", display: "flex", justifyContent: "flex-end" }}>
                  <button type="submit" className="svc-submit">Save Branded Assets</button>
                </div>
              </div>
            )}

            {activeSettingsSection === "email-setting" && (
              <div className="settings-panel-section">
                <h3 className="settings-section-title">Email Configuration</h3>
                <p className="settings-hint">SMTP details for sending inquiry notifications.</p>
                
                <div className="svc-row">
                  <label className="svc-label">
                    <span>SMTP Host</span>
                    <input className="svc-input" placeholder="smtp.gmail.com" value={settingsForm.smtpHost || ""} onChange={(e) => setSettingsForm({ ...settingsForm, smtpHost: e.target.value })} />
                  </label>
                  <label className="svc-label">
                    <span>SMTP Port</span>
                    <input className="svc-input" type="number" placeholder="465" value={settingsForm.smtpPort || ""} onChange={(e) => setSettingsForm({ ...settingsForm, smtpPort: e.target.value })} />
                  </label>
                </div>
                
                <div className="svc-row">
                  <label className="svc-label">
                    <span>SMTP User</span>
                    <input className="svc-input" placeholder="you@example.com" value={settingsForm.smtpUser || ""} onChange={(e) => setSettingsForm({ ...settingsForm, smtpUser: e.target.value })} />
                  </label>
                  <label className="svc-label">
                    <span>SMTP Password</span>
                    <input className="svc-input" type="password" placeholder="••••••••" value={settingsForm.smtpPass || ""} onChange={(e) => setSettingsForm({ ...settingsForm, smtpPass: e.target.value })} />
                  </label>
                </div>

                <div className="svc-row">
                  <label className="svc-label">
                    <span>Send From (Email)</span>
                    <input className="svc-input" placeholder="noreply@example.com" value={settingsForm.mailFrom || ""} onChange={(e) => setSettingsForm({ ...settingsForm, mailFrom: e.target.value })} />
                  </label>
                  <label className="svc-label">
                    <span>Receive Inquiries At (Email)</span>
                    <input className="svc-input" placeholder="admin@example.com" value={settingsForm.inquiryTo || ""} onChange={(e) => setSettingsForm({ ...settingsForm, inquiryTo: e.target.value })} />
                  </label>
                </div>
                <div className="settings-panel-footer" style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #E5E7EB", display: "flex", justifyContent: "flex-end" }}>
                  <button type="submit" className="svc-submit">Save SMTP Settings</button>
                </div>
              </div>
            )}

          </form>
        </div>
      </div>
    </section>
  );
}
