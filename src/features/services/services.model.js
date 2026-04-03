import mongoose from "mongoose";

const servicesSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Service title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    //  Singal (main image)
    thumbnail: {
      type: String,
    },

    // (multiple images)
    gallery: [
      {
        type: String,
      },
    ],

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
 );

 const Service = mongoose.model("Service", servicesSchema);

export default Service;