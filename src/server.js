import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import contactRoutes from "./features/contact/contact.routes.js";
import serviceRoutes from "./features/services/services.routes.js";
import authRoutes from "./features/auth/auth.routes.js"


// load env FIRST
dotenv.config();

// connect database
connectDB();

const app = express();

// middleware
app.use(cors());
app.use(express.json());


app.use("/uploads", express.static("src/uploads"));

// routes
app.use("/api/contact", contactRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/auth", authRoutes)


// test route
app.get("/", (req, res) => {
  res.send("Tenets Softech Backend Running ");
});

// port
const PORT = process.env.PORT || 5000;

// server start
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});