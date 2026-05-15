const authMiddleware =
require(
"../middleware/authMiddleware"
);

const express = require("express");

const router = express.Router();

const {
  getTasks,
  addTask,
  deleteTask,
  updateTask,
  toggleStatus
} = require("../controllers/taskController");

// Get all tasks
router.get(
  "/tasks",
  authMiddleware,
  getTasks
);

router.post(
  "/add-task",
  authMiddleware,
  addTask
);

router.delete(
  "/delete-task/:id",
  authMiddleware,
  deleteTask
);

router.put(
  "/update-task/:id",
  authMiddleware,
  updateTask
);

router.put(
  "/toggle-status/:id",
  authMiddleware,
  toggleStatus
);



module.exports = router;