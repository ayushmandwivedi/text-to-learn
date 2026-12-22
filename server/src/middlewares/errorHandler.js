function errorHandler(error, req, res, next) {
  const status = error.statusCode || error.status || 500;
  const isValidationError = error.name === "ValidationError";
  const isDuplicateKey = error.code === 11000;

  let message = error.message || "Internal server error";
  if (isValidationError) {
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(", ");
  } else if (isDuplicateKey) {
    message = "A record with this value already exists";
  }

  res.status(status || (isValidationError || isDuplicateKey ? 400 : 500)).json({
    error: {
      message,
      status: status || 400
    }
  });
}

module.exports = { errorHandler };
