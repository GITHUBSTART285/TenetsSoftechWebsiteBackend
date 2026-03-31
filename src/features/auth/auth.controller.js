import {registerAdminService,loginAdminService,} from "./auth.service.js";
import { successResponse, errorResponse } from "../../utils/response.js";

// REGISTER
export const registerAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await registerAdminService(email, password);

    return successResponse(res, admin, "Admin registered", 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
};

// LOGIN
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const token = await loginAdminService(email, password);

    return successResponse(res, { token }, "Login successful");
  } catch (error) {
    return errorResponse(res, error.message, 401);
  }
};