import { TaskService } from "../services/task.service.js";

export class TaskController {
  taskService = new TaskService();
  // get all

  list(req, res) {
    const tasks = this.taskService.list();
    res.json(tasks);
  }
  // find

  findById(req, res) {
    const { id } = req.params;

    const task = this.taskService.findById(id);

    if (!task) {
      return res.status(404).json({ message: "task not found" });
    }

    res.json(task);
  }
  // create

  create(req, res) {
    const { title, description } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "title and description are required" });
    }

    const newTask = this.taskService.create(description, title);
    res.status(201).json(newTask);
  }
  // delete

  delete(req, res) {
    const { id } = req.params;
    const task = this.taskService.findById(id);

    if (!task) {
      return res.status(404).json({ message: "task not found" });
    }

    this.taskService.delete(id);
    res.status(200).json({ message: "task deleted" });
  }

  // edit

  edit(req, res) {
    const { id } = req.params;
    const { title, description } = req.body;

    const task = this.taskService.findById(id);

    if (!task) {
      return res.status(404).json({ message: "task not found" });
    }

    const taskEdited = this.taskService.edit(id, title, description);
    res.status(200).json(taskEdited);
  }

  //complete

  completeTask(req, res) {
    const { id } = req.params;
    const task = this.taskService.findById(id);

    if (!task) {
      return res.status(404).json({ message: "task not found" });
    }

    const taskCompleted = this.taskService.completeTask(id);
    res.status(200).json(taskCompleted);
  }
}
