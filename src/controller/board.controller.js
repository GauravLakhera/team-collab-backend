import Board from "../models/board.js";
import Task from "../models/task.js";

export const getBoards = async (req, res) => {
  const boards = await Board.find().sort({ createdAt: -1 });
  res.json(boards);
};

export const createBoard = async (req, res) => {
  const { name } = req.body;
  const board = await Board.create({ name });
  res.status(201).json(board);
};

export const getBoardTasks = async (req, res) => {
  const { id } = req.params;
  const tasks = await Task.find({ boardId: id }).sort({ createdAt: -1 });
  res.json(tasks);
};
