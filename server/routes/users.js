const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Create new user
router.post("/", async (req, res) => {
  try {
    const { name, email, college, department } = req.body;
    const existingUser = await User.findOne({ name });
    if (existingUser) return res.status(400).json({ error: "User already exists" });

    const user = await User.create({
      name,
      email,
      college,
      department,
      joinedGroups: [],
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user by name
router.get("/:name", async (req, res) => {
  try {
    const user = await User.findOne({ name: req.params.name });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user's joinedGroups
router.patch("/:name/join", async (req, res) => {
  try {
    const { groupId } = req.body;
    const user = await User.findOne({ name: req.params.name });
    if (!user) return res.status(404).json({ error: "User not found" });

    if (!user.joinedGroups.includes(groupId)) {
      user.joinedGroups.push(groupId);
      await user.save();
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;