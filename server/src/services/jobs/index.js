import { loadEnv } from "../../config/env.js";
import { getLocalJobs } from "./localJobs.service.js";
import { getExternalJobs } from "./externalJobs.service.js";

/**
 * Entry function to fetch jobs based on env switch.
 * Optionally can filter by skills/location before sending to AI.
 */
export async function getJobs({ skills = [], location = "India" } = {}) {
  const { JOBS_SOURCE } = loadEnv();

  let jobs = [];
  if (JOBS_SOURCE === "external") {
    const queryStr = skills.length ? `${skills.join(" ")} in ${location}` : `developer in ${location}`;
    jobs = await getExternalJobs({ query: queryStr, location });
  } else {
    jobs = await getLocalJobs();
  }

  // Light pre-filtering (optional)
  if (location && location !== "Remote") {
    jobs = jobs.filter(j => (j.location || "").toLowerCase().includes(location.toLowerCase()) || (j.location || "").toLowerCase().includes("remote"));
  }

  // Limit pool to avoid huge prompts
  return jobs.slice(0, 30);
}
