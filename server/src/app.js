import express from "express";
import cors from "cors";
import jobsRouter from "./routes/jobs.route.js";
import { loadEnv } from "./config/env.js";

const app = express();
const env = loadEnv();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.json({ ok: true, service: "AI Job Recommender API" });
});

// routes
app.use("/api/jobs", jobsRouter);

// global error handler (fallback)
app.use((err, _req, res, _next) => {
  console.error("[error]", err);
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error",
  });
});

export default app;
