const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Task = require("../models/task");

// CREATE a task
router.post("/", async (req, res) => {
    try {
        const { title, description } = req.body;

        if (typeof title !== "string" || title.trim() === "") {
            return res.status(400).json({
                message: "Task title is required."
            });
        }

        if (description !== undefined && typeof description !== "string") {
            return res.status(400).json({
                message: "Description must be a string."
            });
        }

        const newTask = new Task({
            title: title.trim(),
            description: description ? description.trim() : ""
        });

        const savedTask = await newTask.save();
        return res.status(201).json(savedTask);

    } catch (error) {
        console.error("Create task error:", error);
        return res.status(500).json({
            message: "Failed to create task."
        });
    }
});

// READ all tasks
router.get("/", async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        return res.status(200).json(tasks);

    } catch (error) {
        console.error("Fetch tasks error:", error);
        return res.status(500).json({
            message: "Failed to fetch tasks."
        });
    }
});

// UPDATE a task
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, completed } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        const updates = {};

        if (title !== undefined) {
            if (typeof title !== "string" || title.trim() === "") {
                return res.status(400).json({
                    message: "Task title cannot be empty."
                });
            }
            updates.title = title.trim();
        }

        if (description !== undefined) {
            if (typeof description !== "string") {
                return res.status(400).json({
                    message: "Description must be a string."
                });
            }
            updates.description = description.trim();
        }

        if (completed !== undefined) {
            if (typeof completed !== "boolean") {
                return res.status(400).json({
                    message: "Completed must be true or false."
                });
            }
            updates.completed = completed;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update."
            });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        return res.status(200).json(updatedTask);

    } catch (error) {
        console.error("Update task error:", error);
        return res.status(500).json({
            message: "Failed to update task."
        });
    }
});

// DELETE a task
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        return res.status(200).json({
            message: "Task deleted successfully."
        });

    } catch (error) {
        console.error("Delete task error:", error);
        return res.status(500).json({
            message: "Failed to delete task."
        });
    }
});

// Export router AFTER defining all routes
module.exports = router;