import Admin from "./auth.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// generate token
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export const registerAdminService = async (email, password) => {
  const existing = await Admin.findOne({ email });
  if (existing) {
    throw new Error("Admin already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await Admin.create({
    email,
    password: hashedPassword,
  });

  return admin;
};

export const loginAdminService = async (email, password) => {
  const admin = await Admin.findOne({ email });
  if (!admin) {
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const token = generateToken(admin._id, admin.role);

  return token;
};