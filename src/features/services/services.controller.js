import Service from "./services.model.js";
import slugify from "../../utils/slugify.js";
import { successResponse } from "../../utils/response.js";
import asyncHandler from "express-async-handler";

// CREATE
export const createService = asyncHandler(async (req, res) => {
  const { title } = req.body;

  const slug = slugify(title);

  const existing = await Service.findOne({ slug });
  if (existing) {
    const err = new Error("Service already exists");
    err.status = 400;
    throw err;
  }

  const image = req.file ? req.file.path : null;

  const service = await Service.create({
    title,
    slug,
    image,
  });

  if (!service) {
    const err = new Error("Service not created");
    err.status = 400;
    throw err;
  }

  return successResponse(res, service, "Service created", 201);
});

// GET ALL
export const getAllServices = asyncHandler(async (req, res) => {
  const services = await Service.find({ isActive: true }).sort({
    createdAt: -1,
  });

  return successResponse(res, services, "Services fetched");
});

// DELETE
export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (!service) {
    const err = new Error("Service not found");
    err.status = 404;
    throw err;
  }

  await service.deleteOne();

  return successResponse(res, null, "Service deleted");
});