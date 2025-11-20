import Task from "../models/task.js";

export const createTask = async (req, res) => {
  const { id } = req.params; // boardId
  const task = await Task.create({ ...req.body, boardId: id });
  res.status(201).json(task);
};

export const updateTask = async (req, res) => {
  const { id } = req.params;
  const task = await Task.findByIdAndUpdate(id, req.body, { new: true });
  res.json(task);
};

export const deleteTask = async (req, res) => {
  const { id } = req.params;
  await Task.findByIdAndDelete(id);
  res.json({ message: "Task deleted" });
};
