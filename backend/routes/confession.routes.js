import { Router } from "express";
import { body, param } from "express-validator";

import {
  createConfession,
  deleteConfession,
  getConfessions,
  toggleLikeConfession,
} from "../controllers/confession.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validateRequest } from "../middleware/validate.middleware.js";

const router = Router();

router.post(
  "/",
  protect,
  [body("content").trim().isLength({ min: 1, max: 500 })],
  validateRequest,
  createConfession,
);

router.get("/", protect, getConfessions);

router.delete(
  "/:id",
  protect,
  [param("id").isMongoId()],
  validateRequest,
  deleteConfession,
);

router.put(
  "/:id/like",
  protect,
  [param("id").isMongoId()],
  validateRequest,
  toggleLikeConfession,
);

export default router;
