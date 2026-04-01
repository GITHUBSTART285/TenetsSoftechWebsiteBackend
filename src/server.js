import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";

import connectDB from "./config/db.js";
import contactRoutes from "./features/contact/contact.routes.js";
import serviceRoutes from "./features/services/services.routes.js";
import authRoutes from "./features/auth/auth.routes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import morgan from "morgan";

// load env FIRST
dotenv.config();

// connect database
connectDB();

const app = express();

// SECURITY 

// helmet (security headers)
app.use(helmet());

// cors (frontend access)
app.use(cors({
  origin: "*", // later replace with frontend URL
}));

// rate limiter (anti-spam)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100, // max requests per IP
  message: "Too many requests, try again later",
});

app.use(limiter);

//  MIDDLEWARE 

// body parser
app.use(express.json());

// logging
app.use(morgan("dev"));

// static uploads
app.use("/uploads", express.static(path.resolve("src/uploads")));

// ROUTES 

app.use("/api/contact", contactRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/auth", authRoutes);

// SWAGGER 

app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ERROR 

app.use(errorMiddleware);

// TEST 

app.get("/", (req, res) => {
  res.send("Tenets Softech Backend Running 🚀");
});

// SERVER 

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});