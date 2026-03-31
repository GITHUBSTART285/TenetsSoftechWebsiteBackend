import jwt from "jsonwebtoken";
import { errorResponse } from "../utils/response.js";

const protect = (req, res, next) => {
  try {
    let token;

    // check token in header
    if (req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return errorResponse(res, "Not authorized, no token", 401);
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // attach user data

    next();
  } catch (error) {
    return errorResponse(res, "Not authorized, invalid token", 401);
  }
};

export default protect;