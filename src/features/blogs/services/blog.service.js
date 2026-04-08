import Blog from "../models/blog.model.js";

// CREATE
export const createBlogService = async (data) => {
  const { title, description, image, author } = data;

  if (!title || !description || !image) {
    throw new Error("Title, description and image are required");
  }

  return await Blog.create({ title, description, image, author });
};

// GET ALL
export const getBlogsService = async () => {
  return await Blog.find().sort({ createdAt: -1 });
};

// GET SINGLE
export const getSingleBlogService = async (id) => {
  const blog = await Blog.findById(id);
  if (!blog) throw new Error("Blog not found");
  return blog;
};

// UPDATE
export const updateBlogService = async (id, data) => {
  const blog = await Blog.findByIdAndUpdate(id, data, { new: true });
  if (!blog) throw new Error("Blog not found");
  return blog;
};

// DELETE
export const deleteBlogService = async (id) => {
  const blog = await Blog.findByIdAndDelete(id);
  if (!blog) throw new Error("Blog not found");
  return blog;
};