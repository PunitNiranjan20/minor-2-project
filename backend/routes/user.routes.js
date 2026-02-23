import { Router } from "express";
import { param } from "express-validator";

import { getUserProfile, toggleFollowUser } from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validateRequest } from "../middleware/validate.middleware.js";

const router = Router();

router.get("/:id", protect, [param("id").isMongoId()], validateRequest, getUserProfile);
router.put(
  "/:id/follow",
  protect,
  [param("id").isMongoId()],
  validateRequest,
  toggleFollowUser,
);

export default router;
