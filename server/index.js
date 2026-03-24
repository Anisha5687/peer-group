const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studysync", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err));

// Import routes
const groupRoutes = require("./routes/groupRoutes");
const userRoutes = require("./routes/users");  // <-- Add this

// Use routes
app.use("/groups", groupRoutes);
app.use("/users", userRoutes);  // <-- Add this

// Start server
app.listen(5000, () => console.log("Server running on http://localhost:5000"));