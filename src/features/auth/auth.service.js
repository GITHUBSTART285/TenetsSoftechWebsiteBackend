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
    const err = new Error("Admin already exists");
    err.status = 400;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await Admin.create({
    email,
    password: hashedPassword,
  });

  return {
    _id: admin._id,
    email: admin.email,
    role: admin.role,
  };
};

export const loginAdminService = async (email, password) => {
  const admin = await Admin.findOne({ email });

  if (!admin) {
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, admin.password);

  if (!isMatch) {
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  const token = generateToken(admin._id, admin.role);

  return token;
};