import { errorResponse } from "../utils/response.js";

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    // req.user protect middleware se aata hai
    if (!roles.includes(req.user.role)) {
      return errorResponse(res, "Access denied", 403);
    }

    next();
  };
};

export default authorizeRoles;