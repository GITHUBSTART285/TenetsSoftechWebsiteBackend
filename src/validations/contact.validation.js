import Joi from "joi";

export const contactSchema = Joi.object({
  name: Joi.string().min(3).required().messages({
    "string.empty": "Name is required",
    "string.min": "Name must be at least 3 characters",
  }),

  email: Joi.string().email().required().messages({
    "string.email": "Invalid email",
    "string.empty": "Email is required",
  }),

  phone: Joi.string().min(10).max(15).required().messages({
    "string.empty": "Phone is required",
    "string.min": "Phone must be at least 10 digits",
    "string.max": "Phone must not exceed 15 digits",
  }),

  message: Joi.string().min(10).required().messages({
    "string.min": "Message must be at least 10 characters",
    "string.empty": "Message is required",
  }),
});