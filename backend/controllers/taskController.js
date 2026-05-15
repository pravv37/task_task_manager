

const Task = require("../models/Task");

// Get all tasks
const getTasks =
  async (req, res) => {

    try {

      const tasks =
        await Task.find({
          userId:
            req.userId
        });

      res.json({
        success: true,
        allTasks: tasks
      });

    } catch (error) {

      res.json({
        success: false,
        message:
          error.message
      });

    }
  };


// Add task
const addTask =
  async (req, res) => {

    try {

      const task =
        await Task.create({
          title:
            req.body.title,

          deadline:
            req.body.deadline,

          status:
            req.body.status,

          userId:
            req.userId
        });

      res.json({
        success: true,
        task
      });

    } catch (error) {

      res.json({
        success: false,
        message:
          error.message
      });

    }
  };

// Delete task
const deleteTask = async (req, res) => {
  try {

    const id = req.params.id;

    await Task.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Task deleted successfully"
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }
};

// Update task
const updateTask = async (req, res) => {
  try {

    const id = req.params.id;

    const updatedTask =
      await Task.findByIdAndUpdate(
        id,
        req.body,
        { new: true }
      );

    res.json({
      success: true,
      message: "Task updated successfully",
      task: updatedTask
    });

    

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }
};

// Toggle status
const toggleStatus = async (req, res) => {
  try {

    const task =
      await Task.findById(req.params.id);

    if (!task) {
      return res.json({
        success: false,
        message: "Task not found"
      });
    }

    task.status =
      task.status === "Pending"
        ? "Completed"
        : "Pending";

    await task.save();

    res.json({
      success: true,
      task
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  getTasks,
  addTask,
  deleteTask,
  updateTask,
  toggleStatus
};