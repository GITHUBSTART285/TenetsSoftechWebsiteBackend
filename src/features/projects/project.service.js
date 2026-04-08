import Project from "./project.model.js";
import cloudinary from "../../config/cloudinary.js";

//  CREATE
export const createProjectService = async (data, files) => {
  const { title, description } = data;

  const thumbnailFile = files?.thumbnail?.[0];
  const galleryFiles = files?.gallery || [];

  let thumbnail = {};
  let images = [];

  // thumbnail upload
  if (thumbnailFile) {
    const result = await cloudinary.uploader.upload(thumbnailFile.path, {
      folder: "projects",
    });

    thumbnail = {
      url: result.secure_url,
      public_id: result.public_id,
    };
  }

  //  gallery upload
  if (galleryFiles.length > 0) {
    images = await Promise.all(
      galleryFiles.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: "projects",
        });

        return {
          url: result.secure_url,
          public_id: result.public_id,
        };
      })
    );
  }

  return await Project.create({
    title,
    description,
    thumbnail,
    images,
  });
};

//  GET ALL
export const getAllProjectsService = async () => {
  return await Project.find();
};

//  GET BY ID
export const getProjectByIdService = async (id) => {
  return await Project.findById(id);
};

//  UPDATE
export const updateProjectService = async (id, data, files) => {
  const project = await Project.findById(id);

  if (!project) return null;

  const thumbnailFile = files?.thumbnail?.[0];
  const galleryFiles = files?.gallery || [];

  //  thumbnail replace
  if (thumbnailFile) {
    if (project.thumbnail?.public_id) {
      await cloudinary.uploader.destroy(project.thumbnail.public_id);
    }

    const result = await cloudinary.uploader.upload(thumbnailFile.path, {
      folder: "projects",
    });

    data.thumbnail = {
      url: result.secure_url,
      public_id: result.public_id,
    };
  }

  // gallery replace
  if (galleryFiles.length > 0) {
    if (project.images?.length > 0) {
      await Promise.all(
        project.images.map((img) =>
          img.public_id ? cloudinary.uploader.destroy(img.public_id) : null
        )
      );
    }

    data.images = await Promise.all(
      galleryFiles.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: "projects",
        });

        return {
          url: result.secure_url,
          public_id: result.public_id,
        };
      })
    );
  }

  return await Project.findByIdAndUpdate(id, data, { new: true });
};

//  DELETE
export const deleteProjectService = async (id) => {
  const project = await Project.findById(id);

  if (!project) return null;

  //  delete thumbnail
  if (project.thumbnail?.public_id) {
    await cloudinary.uploader.destroy(project.thumbnail.public_id);
  }

  //  delete gallery
  if (project.images?.length > 0) {
    await Promise.all(
      project.images.map((img) =>
        img.public_id ? cloudinary.uploader.destroy(img.public_id) : null
      )
    );
  }

  return await Project.findByIdAndDelete(id);
};