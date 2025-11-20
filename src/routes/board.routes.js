import express from "express";
import { getBoards, createBoard, getBoardTasks } from "../controller/board.controller.js";

const router = express.Router();

router.get("/", getBoards);
router.post("/", createBoard);
router.get("/:id/tasks", getBoardTasks);

export default router;
