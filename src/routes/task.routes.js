import express from "express";
import multer from "multer";
import { TaskController } from "../controllers/task.controller.js";

const taskController = new TaskController();

const upload = multer({
  storage: multer.memoryStorage(),
});

const taskRouter = express.Router();

taskRouter.get("/", taskController.list.bind(taskController));
taskRouter.get("/:id", taskController.findById.bind(taskController));
taskRouter.post("/", taskController.create.bind(taskController));
taskRouter.post(
  "/import",
  upload.single("file"),
  taskController.import.bind(taskController),
);
taskRouter.put("/:id", taskController.edit.bind(taskController));
taskRouter.patch(
  "/:id/complete",
  taskController.completeTask.bind(taskController),
);
taskRouter.delete("/:id", taskController.delete.bind(taskController));

export { taskRouter };
