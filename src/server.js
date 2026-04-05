import dotenv from "dotenv";
dotenv.config(); // ALWAYS FIRST

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";

import connectDB from "./config/db.js";

// Routes
import contactRoutes from "./features/contact/contact.routes.js";
import serviceRoutes from "./features/services/services.routes.js";
import authRoutes from "./features/auth/auth.routes.js";
import reviewRoutes from "./features/review/review.routes.js";
import projectRoutes from "./features/projects/project.routes.js";

import errorMiddleware from "./middleware/errorMiddleware.js";


import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

const app = express();


connectDB();


app.use(cors());
app.use(express.json());
app.use(helmet());


app.use(morgan("dev"));


const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100, // limit each IP to 100 requests
});
app.use(limiter);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use("/api/contact", contactRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/projects", projectRoutes);


app.use(errorMiddleware);


const PORT = process.env.PORT || 5000;
console.log("PORT:", PORT);
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});