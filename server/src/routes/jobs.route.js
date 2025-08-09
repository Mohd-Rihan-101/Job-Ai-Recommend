import { Router } from "express";
import {
  recommendJobsController,
  healthController,
} from "../controllers/jobs.controller.js";

const router = Router();

router.get("/health", healthController);

// Recommend jobs with AI
router.post("/recommend", recommendJobsController);

export default router;
