export function sanitizeInputs(body = {}) {
  const out = {};
  // normalize arrays
  if (Array.isArray(body.skills)) {
    out.skills = body.skills.map(s => String(s).trim()).filter(Boolean);
  } else if (typeof body.skills === "string") {
    out.skills = body.skills.split(",").map(s => s.trim()).filter(Boolean);
  } else {
    out.skills = [];
  }

  out.experience = body.experience ? String(body.experience).trim() : "Fresher";
  out.location = body.location ? String(body.location).trim() : "Remote";

  if (body.topN != null) {
    const n = Number(body.topN);
    out.topN = Number.isFinite(n) ? Math.max(1, Math.min(10, n)) : 5;
  } else {
    out.topN = 5;
  }

  return out;
}
