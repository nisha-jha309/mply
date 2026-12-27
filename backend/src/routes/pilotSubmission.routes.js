import { Router } from "express";
import { createPilotSubmission } from "../controllers/pilotSubmission.controller.js";
import { pilotSubmissionLimiter } from "../middleware/rateLimiter.js";
import { validatePilotSubmission } from "../middleware/validatePilotSubmission.js";

const router = Router();

// Public submission endpoint only. No public GET/list route is exposed.
router.post("/", pilotSubmissionLimiter, validatePilotSubmission, createPilotSubmission);

export default router;
