import Joi from "joi";

export const reviewValidation = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    rating: Joi.number().min(1).max(5).required(),
    reviewText: Joi.string().min(5).required(),
  });

  return schema.validate(data);
};