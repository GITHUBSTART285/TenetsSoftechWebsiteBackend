import express from "express";
import {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
} from "./review.controller.js";

import protect from "../../middleware/authMiddleware.js";

const router = express.Router();

// CREATE
router.post("/", protect, createReview);

// GET ALL
router.get("/", getReviews);
// GET ID
router.get("/:id", getReviewById);

// UPDATE
router.patch("/:id", protect, updateReview);

// DELETE
router.delete("/:id", protect, deleteReview);

export default router;