import Service from "./services.model.js";
import slugify from "../../utils/slugify.js";
import { successResponse, errorResponse } from "../../utils/response.js";

// CREATE
export const createService = async (req, res) => {
  try {
    const { title } = req.body;

    const slug = slugify(title);

    const existing = await Service.findOne({ slug });
    if (existing) {
      return errorResponse(res, "Service already exists", 400);
    }

    // image path
    const image = req.file ? req.file.path : null;

    const service = await Service.create({
      title,
      slug,
      image,
    });

    return successResponse(res, service, "Service created", 201);
  } catch (error) {
    console.error(error.message);
    return errorResponse(res, "Server Error");
  }
};

// GET ALL
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort({
      createdAt: -1,
    });

    return successResponse(res, services, "Services fetched");
  } catch (error) {
    console.error(error.message);
    return errorResponse(res, "Server Error");
  }
};

// DELETE
export const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return errorResponse(res, "Service not found", 404);
    }

    await service.deleteOne();

    return successResponse(res, null, "Service deleted");
  } catch (error) {
    console.error(error.message);
    return errorResponse(res, "Server Error");
  }
};