import * as reviewService from "./review.service.js";
import { reviewValidation } from "./review.validation.js";

// CREATE
export const createReview = async (req, res) => {
  try {
    const { error } = reviewValidation(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const review = await reviewService.createReviewService(
      req.body,
      req.user.id
    );

    res.status(201).json({
      success: true,
      data: review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL
export const getReviews = async (req, res) => {
  try {
    const reviews = await reviewService.getReviewsService();

    res.status(200).json({
      success: true,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE
export const updateReview = async (req, res) => {
  try {
    const review = await reviewService.updateReviewService(
      req.params.id,
      req.user.id,
      req.body
    );

    res.status(200).json({
      success: true,
      data: review,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// GET BY ID
export const getReviewById = async (req, res) => {
  try {
    const review = await reviewService.getReviewByIdService(req.params.id);

    res.status(200).json({
      success: true,
      data: review,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE
export const deleteReview = async (req, res) => {
  try {
    await reviewService.deleteReviewService(req.params.id, req.user.id);

    res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};