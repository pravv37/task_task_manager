require("dotenv").config();

const authRoutes =
require("./routes/authRoutes");

const express = require("express");
const cors = require("cors");

const connectDB = require("./db");

const taskRoutes =
  require("./routes/taskRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use("/", taskRoutes);
app.use("/", authRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Task Manager API Running");
});

// Server
const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});