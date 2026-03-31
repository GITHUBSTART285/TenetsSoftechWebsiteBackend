export const successResponse = (
  res,
  data = null,
  message = "Success",
  status = 200
) => {
  return res.status(status).json({
    success: true,
    message,
    ...(data && { data }),
  });
};

export const errorResponse = (res, message, status = 500) => {
  return res.status(status).json({
    success: false,
    message,
  });
};