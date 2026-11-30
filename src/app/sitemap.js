import { execFileSync } from "node:child_process";
import { corePages, SITE_URL } from "../seo/site";
import { localPageConfigs } from "../data/localPages";

export const dynamic = "force-static";

// Source files whose last commit marks a page's last real content change.
const pageSources = {
  "privacy-policy": ["src/app/privacy-policy/page.jsx"],
  home: ["src/views/HomePage.jsx"],
  about: ["src/views/AboutPage.jsx"],
  faqs: ["src/views/FAQsPage.jsx"],
  "schedule-a-tour": ["src/views/ScheduleTourPage.jsx"],
  "virtual-tour": ["src/views/VirtualTourPage.jsx"],
  admissions: ["src/views/AdmissionsPage.jsx"],
  "care-and-services": ["src/views/CareServicesPage.jsx"],
};
const localSources = ["src/views/LocalLandingPage.jsx", "src/data/localPages.js"];

function lastCommitDate(files) {
  try {
    const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf8" }).trim();
    return date ? new Date(date) : undefined;
  } catch {
    return undefined;
  }
}

export default function sitemap() {
  const localDate = lastCommitDate(localSources);
  return [
    ...Object.entries(corePages).map(([key, { path }]) => ({ path, lastModified: lastCommitDate(pageSources[key] || []) })),
    ...localPageConfigs.map(({ path }) => ({ path, lastModified: localDate })),
  ].map(({ path, lastModified }) => ({
    url: new URL(path, SITE_URL).toString(),
    ...(lastModified ? { lastModified } : {}),
  }));
}
