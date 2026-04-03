import Joi from "joi";

export const contactSchema = Joi.object({
  firstName: Joi.string().min(2).required().messages({
    "string.empty": "First name is required",
    "string.min": "First name must be at least 2 characters",
  }),

  lastName: Joi.string().min(2).required().messages({
    "string.empty": "Last name is required",
    "string.min": "Last name must be at least 2 characters",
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