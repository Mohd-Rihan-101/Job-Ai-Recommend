import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function getLocalJobs() {
  const p = path.join(__dirname, "../../data/jobs.sample.json");
  const raw = fs.readFileSync(p, "utf-8");
  const list = JSON.parse(raw);

  // normalize shape
  return list.map(j => ({
    title: j.title,
    company: j.company || "Not specified",
    location: j.location || "Remote",
    skills: j.skills || [],
    type: j.type || "Full-time",
    experience: j.experience || "Fresher",
    url: j.url || ""
  }));
}
