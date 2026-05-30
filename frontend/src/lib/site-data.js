import {
  defaultProjects,
  defaultServices,
  defaultSiteSettings,
  defaultTestimonials,
  normalizeSiteSettings
} from "../../../shared/defaultContent.js";
import { API_BASE } from "./api.js";

async function safeJson(path) {
  try {
    const response = await fetch(`${API_BASE}${path}`, { cache: "no-store" });
    if (!response.ok) {
      return null;
    }
    return response.json();
  } catch {
    return null;
  }
}

export async function getPublicData() {
  const [settingsResponse, servicesResponse, projectsResponse] = await Promise.all([
    safeJson("/api/settings"),
    safeJson("/api/services"),
    safeJson("/api/projects")
  ]);

  return {
    settings: normalizeSiteSettings(settingsResponse?.settings || defaultSiteSettings),
    services: servicesResponse?.services || defaultServices,
    projects: projectsResponse?.projects || defaultProjects,
    testimonials: defaultTestimonials
  };
}
