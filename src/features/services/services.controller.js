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

  // (Cloudinary multiple upload)
  const thumbnail = req.files.thumbnail?.[0]?.path || null;
  const gallery = req.files.gallery?.map(file => file.path) || [];

  const service = await Service.create({
    title,
    slug,
    thumbnail,
    gallery,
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


import cloudinary from "../../config/cloudinary.js";

// UPDATE
export const updateService = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title } = req.body;

  const service = await Service.findById(id);
  if (!service) {
    const err = new Error("Service not found");
    err.status = 404;
    throw err;
  }

  //  UPDATE TITLE
  if (title) {
    service.title = title;
    service.slug = slugify(title);
  }

  //  THUMBNAIL REPLACE
  if (req.files?.thumbnail) {
    // OLD DELETE
    if (service.thumbnail) {
      const publicId = service.thumbnail.split("/").slice(-2).join("/").split(".")[0];
      await cloudinary.uploader.destroy(publicId);
    }

    // NEW SET
    service.thumbnail = req.files.thumbnail[0].path;
  }

  // GALLERY REPLACE (optional)
  if (req.files?.gallery) {
    // OLD DELETE ALL
    for (let img of service.gallery) {
      const publicId = img.split("/").slice(-2).join("/").split(".")[0];
      await cloudinary.uploader.destroy(publicId);
    }

    // NEW SET
    service.gallery = req.files.gallery.map(file => file.path);
  }

  await service.save();

  return successResponse(res, service, "Service updated");
});

// DELETE
// DELETE
export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (!service) {
    const err = new Error("Service not found");
    err.status = 404;
    throw err;
  }

  // DELETE THUMBNAIL
  if (service.thumbnail) {
    const publicId = service.thumbnail
      .split("/")
      .slice(-2)
      .join("/")
      .split(".")[0];

    await cloudinary.uploader.destroy(publicId);
  }

  // DELETE GALLERY IMAGES
  for (let img of service.gallery) {
    const publicId = img
      .split("/")
      .slice(-2)
      .join("/")
      .split(".")[0];

    await cloudinary.uploader.destroy(publicId);
  }

  await service.deleteOne();

  return successResponse(res, null, "Service deleted");
});