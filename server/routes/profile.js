const express = require("express");
const router = express.Router();
const Profile = require("../models/Profile");

// ✅ GET PROFILE by email
router.get("/:email", async (req, res) => {
  try {
    const profile = await Profile.findOne({ email: req.params.email });
    if (!profile) return res.json({});
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ UPDATE / CREATE PROFILE
router.put("/", async (req, res) => {
  try {
    const { email, name, college, bio } = req.body;

    let profile = await Profile.findOne({ email });

    if (profile) {
      // update existing profile
      profile.name = name;
      profile.college = college;
      profile.bio = bio;
      await profile.save();
    } else {
      // create new profile
      profile = new Profile({ email, name, college, bio });
      await profile.save();
    }

    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;