const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ✅ GET or CREATE profile
router.post("/profile", async (req, res) => {
  try {
    const { email } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({ email });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to load profile" });
  }
});

// ✅ UPDATE profile
router.put("/profile", async (req, res) => {
  try {
    const { email, name, college, bio } = req.body;

    const user = await User.findOneAndUpdate(
      { email },
      { name, college, bio },
      { new: true } // 🔥 important
    );

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
});

module.exports = router;