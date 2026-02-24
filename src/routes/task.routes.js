import express from "express";
import { TaskController } from "../controllers/task.controller.js";

const taskController = new TaskController();

const taskRouter = express.Router();

taskRouter.get("/", taskController.list.bind(taskController));
taskRouter.get("/:id", taskController.findById.bind(taskController));
taskRouter.post("/", taskController.create.bind(taskController));
taskRouter.put("/:id", taskController.edit.bind(taskController));
taskRouter.patch(
  "/:id/complete",
  taskController.completeTask.bind(taskController),
);
taskRouter.delete("/:id", taskController.delete.bind(taskController));

export { taskRouter };
