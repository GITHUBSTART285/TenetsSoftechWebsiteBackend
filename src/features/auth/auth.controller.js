import {registerAdminService,loginAdminService,} from "./auth.service.js";
import { successResponse } from "../../utils/response.js";
import asyncHandler from "express-async-handler";

// REGISTER
export const registerAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await registerAdminService(email, password);

  if (!admin) {
    const err = new Error("Admin registration failed");
    err.status = 400;
    throw err;
  }

  return successResponse(res, admin, "Admin registered", 201);
});

// LOGIN
export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const token = await loginAdminService(email, password);

  if (!token) {
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  return successResponse(res, { token }, "Login successful");
});