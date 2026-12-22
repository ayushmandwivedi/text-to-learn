const mongoose = require("mongoose");

async function connectDatabase() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    if (process.env.NODE_ENV === "test") {
      return null;
    }
    throw new Error("MONGO_URI is required");
  }

  await mongoose.connect(uri);
  return mongoose.connection;
}

async function disconnectDatabase() {
  await mongoose.disconnect();
}

module.exports = { connectDatabase, disconnectDatabase };
