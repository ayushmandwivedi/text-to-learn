const mongoose = require("mongoose");
const { HttpError } = require("../utils/HttpError");

function validateObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new HttpError(400, "Invalid record identifier");
  }
  next();
}

module.exports = { validateObjectId };
