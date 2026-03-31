import express from "express";
import {createService,deleteService,getAllServices,} from "./services.controller.js";
import protect from "../../middleware/authMiddleware.js";
import { ROLES } from "../../constants/roles.js";
import authorizeRoles from "../../middleware/roleMiddleware.js";
import upload from "../../middleware/uploadMiddleware.js";

const router = express.Router();

// POST → create service (protected)
router.post("/",protect,authorizeRoles(ROLES.ADMIN, ROLES.SUPER_ADMIN),upload.single("image"),createService);

// GET → get all services (public)
router.get("/", getAllServices);

// DELETE → delete service (protected)
router.delete("/:id",protect,authorizeRoles(ROLES.SUPER_ADMIN),deleteService);

export default router;