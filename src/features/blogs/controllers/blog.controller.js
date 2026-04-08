import {
  createBlogService,
  getBlogsService,
  getSingleBlogService,
  updateBlogService,
  deleteBlogService,
} from "../services/blog.service.js";

// CREATE
export const createBlog = async (req, res) => {
  try {
    const blog = await createBlogService(req.body);

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: blog,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL
export const getBlogs = async (req, res) => {
  try {
    const blogs = await getBlogsService();

    res.json({
      success: true,
      data: blogs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE
export const getSingleBlog = async (req, res) => {
  try {
    const blog = await getSingleBlogService(req.params.id);

    res.json({
      success: true,
      data: blog,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE
export const updateBlog = async (req, res) => {
  try {
    const blog = await updateBlogService(req.params.id, req.body);

    res.json({
      success: true,
      message: "Blog updated",
      data: blog,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE
export const deleteBlog = async (req, res) => {
  try {
    await deleteBlogService(req.params.id);

    res.json({
      success: true,
      message: "Blog deleted",
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};