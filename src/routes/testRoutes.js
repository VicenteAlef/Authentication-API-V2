import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { test } from "../controllers/testController.js";

const router = Router();

router.get("/test", authMiddleware, test);

export default router;
