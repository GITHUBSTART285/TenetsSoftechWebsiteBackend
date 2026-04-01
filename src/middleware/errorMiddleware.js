const errorMiddleware = (err, req, res, next) => {
  console.error(" ERROR:", {
    message: err.message,
    stack: err.stack,
    path: req.originalUrl,
    method: req.method,
  });

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Server Error",
  });
};

export default errorMiddleware; 