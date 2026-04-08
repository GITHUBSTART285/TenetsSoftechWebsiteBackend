import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "tenets-services",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

const upload = multer({ storage });

//  IMPORTANT FIX
export const uploadFields = upload.fields([
  { name: "thumbnail", maxCount: 1 },
  { name: "gallery", maxCount: 5 },
]);

export default upload;