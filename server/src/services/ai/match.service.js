import { openai } from "../../config/openai.js";

/**
 * Uses OpenAI to rank jobs and return top matches with reasons and skill gaps.
 * @param {{user:{skills:string[],experience:string,location:string},jobs:any[],topN:number}} param0
 */
export async function matchJobsWithAI({ user, jobs, topN = 5 }) {
  const sys = `
You are a helpful assistant that selects the best matching jobs for a user.
Return STRICT JSON with keys: matches (array of {title, company, location, score, reason}), skillGaps (array of strings).
Score range 0-100. Higher is better. Keep matches length <= ${topN}.
If job lacks company, fill with "Not specified".
`;

  const userMsg = {
    role: "user",
    content:
`USER PROFILE:
- Skills: ${user.skills.join(", ") || "N/A"}
- Experience: ${user.experience}
- Location Preference: ${user.location}

JOBS POOL (JSON):
${JSON.stringify(jobs, null, 2)}

TASK:
1) Rank and pick up to ${topN} best jobs for the user.
2) For each, return: title, company, location, score, reason (1-2 lines).
3) Also return skillGaps: missing/weak skills the user should learn.
Return ONLY JSON.`
  };

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: sys },
      userMsg
    ],
    temperature: 0.3,
  });

  let text = completion.choices?.[0]?.message?.content || "{}";

  // Try to extract JSON safely
  try {
    // Some models may wrap JSON in markdown; trim code fences if present
    const cleaned = text.trim().replace(/^```json\s*/i, "").replace(/```$/i, "");
    const json = JSON.parse(cleaned);
    // basic shape guard
    return {
      matches: Array.isArray(json.matches) ? json.matches : [],
      skillGaps: Array.isArray(json.skillGaps) ? json.skillGaps : []
    };
  } catch (e) {
    console.error("[matchJobsWithAI] JSON parse failed:", e, "raw:", text);
    // graceful fallback (no AI formatting)
    return { matches: [], skillGaps: [] };
  }
}
