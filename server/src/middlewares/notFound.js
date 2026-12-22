function notFound(req, res) {
  res.status(404).json({
    error: {
      message: `Route ${req.method} ${req.originalUrl} not found`,
      status: 404
    }
  });
}

module.exports = { notFound };
