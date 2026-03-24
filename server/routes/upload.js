const express = require("express");
const multer = require("multer");
const path = require("path");
const Message = require("../models/Messages");

const router = express.Router();

// Ensure uploads folder exists
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

// Accept images, videos, audio, documents
const allowedTypes = [
  "image/png", "image/jpeg", "image/jpg", "image/gif",
  "video/mp4", "video/mov", "video/webm",
  "audio/mpeg", "audio/wav",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

const fileFilter = (req, file, cb) => {
  if (allowedTypes.includes(file.mimetype)) cb(null, true);
  else cb(new Error("File type not allowed"), false);
};

const upload = multer({ storage, fileFilter });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const { groupId, user } = req.body;
    const type = req.file.mimetype.split("/")[0]; // image, video, audio, application

    const message = await Message.create({
      groupId,
      user,
      message: req.file.filename,
      type,
    });

    res.json(message);
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: "File upload failed" });
  }
});

module.exports = router;