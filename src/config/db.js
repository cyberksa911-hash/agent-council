const mongoose = require("mongoose");
const { MONGO_URI } = require("./env");

module.exports = async () => {
  try {
    if (!MONGO_URI) {
      console.warn("MONGO_URI is not defined in .env file. Database connection skipped.");
      return;
    }
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    console.warn("Continuing without MongoDB...");
  }
};
