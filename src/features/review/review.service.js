import Review from "./review.model.js";

// CREATE
export const createReviewService = async (data, userId) => {
  return await Review.create({
    ...data,
    userId,
  });
};

// GET ALL
export const getReviewsService = async () => {
  return await Review.find();
};

// GET BY ID  ✅ (ADD THIS)
export const getReviewByIdService = async (id) => {
  const review = await Review.findById(id);

  if (!review) {
    throw new Error("Review not found");
  }

  return review;
};

// UPDATE
export const updateReviewService = async (id, userId, data) => {
  const review = await Review.findById(id);

  if (!review) throw new Error("Review not found");

  if (review.userId.toString() !== userId.toString()) {
    throw new Error("Not allowed");
  }

  if (data.rating !== undefined) review.rating = data.rating;
  if (data.reviewText !== undefined) review.reviewText = data.reviewText;

  await review.save();
  return review;
};

// DELETE
export const deleteReviewService = async (id, userId) => {
  const review = await Review.findById(id);

  if (!review) throw new Error("Review not found");

  if (review.userId.toString() !== userId.toString()) {
    throw new Error("Not allowed");
  }

  await review.deleteOne();
};