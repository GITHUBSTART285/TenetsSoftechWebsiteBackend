import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    author: { type: String, default: "Admin" },
  },
  { timestamps: true }
);

export default mongoose.model("Blog", blogSchema);