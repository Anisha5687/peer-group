const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  groupId: { type: String, required: true },
  user: { type: String, required: true },
  message: { type: String, required: true }, // text or filename
  type: { type: String, default: "text" },   // text, image, video, audio, application
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Message", messageSchema);