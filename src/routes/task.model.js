import express from "express";
import { createTask, updateTask, deleteTask } from "../controller/task.controller.js";

const router = express.Router();

router.post("/:id/tasks", createTask); // boardId
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
