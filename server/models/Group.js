const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema({
  name: String,
  subject: String,
  members: [String]
});

module.exports = mongoose.model("Group", groupSchema);