import Project from "./project.model.js";

// CREATE
export const createProjectService = async (data) => {
  return await Project.create(data);
};

// GET ALL
export const getAllProjectsService = async () => {
  return await Project.find();
};

// GET BY ID 
export const getProjectByIdService = async (id) => {
  return await Project.findById(id);
};

// UPDATE
export const updateProjectService = async (id, data) => {
  return await Project.findByIdAndUpdate(id, data, { new: true });
};

// DELETE
export const deleteProjectService = async (id) => {
  return await Project.findByIdAndDelete(id);
};