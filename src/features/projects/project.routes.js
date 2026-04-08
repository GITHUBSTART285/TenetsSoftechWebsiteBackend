import express from "express";
import upload from "../../middleware/uploadMiddleware.js";

import {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject
} from "./project.controller.js";

const router = express.Router();

//  CREATE (thumbnail + gallery)
router.post(
  "/",
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "gallery", maxCount: 10 }
  ]),
  createProject
);

router.get("/", getAllProjects);
router.get("/:id", getProjectById);
router.patch(
  "/:id",
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "gallery", maxCount: 10 }
  ]),
  updateProject
);
router.delete("/:id", deleteProject);

export default router;