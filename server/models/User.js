const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  email: { type: String },
  college: { type: String },
  department: { type: String },
  joinedGroups: [{ type: mongoose.Schema.Types.ObjectId, ref: "Group" }], // stores group IDs
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);