const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema({
  name: String,
  subject: String,
  college: String,   // ✅ added
  time: String,      // ✅ added
  members: [String], // ✅ array
});

module.exports = mongoose.model("Group", groupSchema);