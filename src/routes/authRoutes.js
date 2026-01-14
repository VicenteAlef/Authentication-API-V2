import { Router } from "express";
import {
  signup,
  verifyEmail,
  login,
  verifyLogin,
} from "../controllers/authController.js";

const router = Router();

router.post("/signup", signup);
router.post("/verify-email", verifyEmail); // For initial account activation
router.post("/login", login); // Step 1: Returns 200 OK + sends email
router.post("/login/verify", verifyLogin); // Step 2: Returns JWT token

export default router;
