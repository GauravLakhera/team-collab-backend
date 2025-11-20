import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/database/db.js";

import boardRoutes from "./src/routes/board.routes.js";
import taskRoutes from "./src/routes/task.model.js";

dotenv.config();
connectDB();

const app = express();


app.use(cors());
app.use(express.json());

app.use("/boards", boardRoutes);
app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Team Collaboration Board API running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
