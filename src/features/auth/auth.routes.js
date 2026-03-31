import express from "express";
import { loginAdmin, registerAdmin } from "./auth.controller.js";


const router = express.Router();

// POST /api/auth/register
router.post("/register", registerAdmin);

// POST /api/auth/login
router.post("/login", loginAdmin);

export default router;