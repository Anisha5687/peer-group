const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: String,
  college: String,
  bio: String,
});

module.exports = mongoose.model("Profile", profileSchema);