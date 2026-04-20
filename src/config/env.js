require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 5000,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET || "supersecretkey",
  TWILIO_SID: process.env.TWILIO_SID,
  TWILIO_AUTH: process.env.TWILIO_AUTH,
  TWILIO_PHONE: process.env.TWILIO_PHONE,
};
