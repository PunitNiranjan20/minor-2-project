export const notFound = (req, res, next) => {
  const error = new Error(`Not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

export const errorHandler = (err, _req, res, _next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  const oauthDetails =
    err?.oauthError?.data || err?.oauthError?.message || err?.oauthError?.statusCode;

  res.status(statusCode).json({
    message: err.message || "Internal Server Error",
    details: process.env.NODE_ENV === "production" ? undefined : oauthDetails,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
};
