import dotenv from "dotenv";

let _cached = null;
export function loadEnv() {
  if (_cached) return _cached;
  dotenv.config();

  const env = {
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV || "development",
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    JOBS_SOURCE: process.env.JOBS_SOURCE || "local",
    EXTERNAL_JOBS_PROVIDER: process.env.EXTERNAL_JOBS_PROVIDER || "jsearch",
    RAPIDAPI_KEY: process.env.RAPIDAPI_KEY || "",
  };

  if (!env.OPENAI_API_KEY) {
    console.warn("[env] OPENAI_API_KEY not set — AI endpoints will fail");
  }
  if (env.JOBS_SOURCE === "external" && !env.RAPIDAPI_KEY) {
    console.warn("[env] RAPIDAPI_KEY not set but JOBS_SOURCE=external");
  }

  _cached = env;
  return env;
}
