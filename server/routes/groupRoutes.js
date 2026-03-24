// // const express = require("express");
// // const router = express.Router();
// // const Group = require("../models/Group");

// // // ✅ CREATE GROUP
// // router.post("/", async (req, res) => {
// //   try {
// //     const group = await Group.create(req.body);
// //     res.json(group);
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: "Failed to create group" });
// //   }
// // });

// // // ✅ GET GROUPS
// // router.get("/", async (req, res) => {
// //   try {
// //     const groups = await Group.find();
// //     res.json(groups);
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: "Failed to fetch groups" });
// //   }
// // });

// // // ✅ JOIN GROUP
// // router.post("/:id/join", async (req, res) => {
// //   try {
// //     const updatedGroup = await Group.findByIdAndUpdate(
// //       req.params.id,
// //       { $addToSet: { members: req.body.user } }, // add user to members array
// //       { new: true } // return the updated group
// //     );

// //     res.json({ message: "joined", group: updatedGroup }); // return JSON
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: "Join failed" });
// //   }
// // });

// // module.exports = router;
// // server/routes/groups.js
// const express = require("express");
// const router = express.Router();
// const Group = require("../models/Group");

// // ✅ CREATE GROUP
// router.post("/", async (req, res) => {
//   try {
//     const { name } = req.body;
//     if (!name || name.trim() === "") {
//       return res.status(400).json({ error: "Group name is required" });
//     }

//     const group = await Group.create({
//       name: name.trim(),
//       members: [], // initialize members array
//     });

//     res.status(201).json(group);
//   } catch (err) {
//     console.error("Create group error:", err);
//     res.status(500).json({ error: "Failed to create group" });
//   }
// });

// // ✅ GET GROUPS
// router.get("/", async (req, res) => {
//   try {
//     const groups = await Group.find();
//     res.json(groups);
//   } catch (err) {
//     console.error("Fetch groups error:", err);
//     res.status(500).json({ error: "Failed to fetch groups" });
//   }
// });

// // ✅ JOIN GROUP
// router.post("/:id/join", async (req, res) => {
//   try {
//     const { user } = req.body;
//     if (!user || user.trim() === "") {
//       return res.status(400).json({ error: "User is required to join group" });
//     }

//     const updatedGroup = await Group.findByIdAndUpdate(
//       req.params.id,
//       { $addToSet: { members: user.trim() } }, // add user to members array
//       { new: true }
//     );

//     if (!updatedGroup) {
//       return res.status(404).json({ error: "Group not found" });
//     }

//     res.json({ message: "joined", group: updatedGroup });
//   } catch (err) {
//     console.error("Join group error:", err);
//     res.status(500).json({ error: "Join failed" });
//   }
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// ✅ Define a Group schema
const groupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  members: { type: [String], default: [] }, // store user emails or ids
  createdAt: { type: Date, default: Date.now },
});

const Group = mongoose.model("Group", groupSchema);

// ✅ Create group
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Group name is required" });

    const group = await Group.create({ name });
    res.status(201).json(group);
  } catch (err) {
    console.error("Error creating group:", err);
    res.status(500).json({ error: "Failed to create group" });
  }
});

// ✅ Get all groups
router.get("/", async (req, res) => {
  try {
    const groups = await Group.find();
    res.json(groups);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch groups" });
  }
});

// ✅ Join a group
router.post("/:id/join", async (req, res) => {
  try {
    const { user } = req.body;
    const { id } = req.params;

    const group = await Group.findById(id);
    if (!group) return res.status(404).json({ error: "Group not found" });

    if (!group.members.includes(user)) group.members.push(user);
    await group.save();

    res.json(group);
  } catch (err) {
    console.error("Error joining group:", err);
    res.status(500).json({ error: "Failed to join group" });
  }
});

module.exports = router;