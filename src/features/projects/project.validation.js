import Joi from "joi";

export const projectSchema = Joi.object({
  title: Joi.string().min(3).required(),
  description: Joi.string().min(10).required(),
  technologies: Joi.array().items(Joi.string()).min(1).required(),
  images: Joi.array().items(Joi.string().uri()).optional(),
  liveLink: Joi.string().uri().optional(),
  githubLink: Joi.string().uri().optional(),
});