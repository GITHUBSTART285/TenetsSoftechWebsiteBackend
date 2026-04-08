import express from "express";
import {
  createBlog,
  getBlogs,
  getSingleBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blog.controller.js";

const router = express.Router();

// CREATE
router.post("/create", createBlog);

// GET ALL
router.get("/", getBlogs);

// GET SINGLE
router.get("/:id", getSingleBlog);

// UPDATE
router.put("/:id", updateBlog);

// DELETE
router.delete("/:id", deleteBlog);

export default router;