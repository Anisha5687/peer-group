
const express = require("express");
const router = express.Router();
const Group = require("../models/Group");
const User = require("../models/User"); // ✅ import User model

// Create a group
router.post("/", async (req, res) => {
  try {
    const group = await Group.create({ ...req.body, members: [] });
    res.json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all groups
router.get("/", async (req, res) => {
  try {
    const groups = await Group.find();
    res.json(groups);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Join a group
router.post("/:id/join", async (req, res) => {
  const { id } = req.params;
  const { user } = req.body;

  try {
    // 1️⃣ Add user to group members if not already there
    const group = await Group.findByIdAndUpdate(
      id,
      { $addToSet: { members: user } },
      { new: true }
    );

    if (!group) return res.status(404).json({ error: "Group not found" });

    // 2️⃣ Add group to user's joinedGroups
    const u = await User.findOne({ name: user });
    if (u && !u.joinedGroups.includes(id)) {
      u.joinedGroups.push(id);
      await u.save();
    }

    res.json(group);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;