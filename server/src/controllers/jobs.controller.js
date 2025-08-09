import { getJobs } from "../services/jobs/index.js";
import { matchJobsWithAI } from "../services/ai/match.service.js";
import { sanitizeInputs } from "../utils/sanitize.js";

export async function healthController(_req, res) {
  res.json({ ok: true, time: new Date().toISOString() });
}

export async function recommendJobsController(req, res, next) {
  try {
    // expected body: { skills: string[], experience: string, location: string, topN?: number }
    const { skills = [], experience = "Fresher", location = "Remote", topN = 5 } =
      sanitizeInputs(req.body);

    // 1) get jobs (local or external)
    const jobs = await getJobs({ skills, location });

    // 2) AI scoring + reasons
    const result = await matchJobsWithAI({ user: { skills, experience, location }, jobs, topN });

    res.json(result);
  } catch (err) {
    next(err);
  }
}
