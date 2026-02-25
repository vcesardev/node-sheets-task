import { TaskService } from "../services/task.service.js";

export class TaskController {
  taskService = new TaskService();
  // get all

  async list(req, res) {
    const page = Number.parseInt(req.query.page, 10) || 1;
    const limit = Number.parseInt(req.query.limit, 10) || 20;

    const tasks = this.taskService.list(page, limit);

    res.json({
      ...tasks,
    });
  }
  // find

  async findById(req, res) {
    const { id } = req.params;

    const task = this.taskService.findById(id);

    if (!task) {
      return res.status(404).json({ message: "task not found" });
    }

    res.json(task);
  }
  // create

  async create(req, res) {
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

  async delete(req, res) {
    const { id } = req.params;
    const task = this.taskService.findById(id);

    if (!task) {
      return res.status(404).json({ message: "task not found" });
    }

    this.taskService.delete(id);
    res.status(200).json({ message: "task deleted" });
  }

  // edit

  async edit(req, res) {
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

  async completeTask(req, res) {
    const { id } = req.params;
    const task = this.taskService.findById(id);

    if (!task) {
      return res.status(404).json({ message: "task not found" });
    }

    const taskCompleted = this.taskService.completeTask(id);
    res.status(200).json(taskCompleted);
  }

  //import

  async import(req, res) {
    console.log(req.file);
    if (!req.file) {
      return res.status(400).json({ message: "Nenhum arquivo enviado" });
    }

    const result = await this.taskService.importFiles(req.file);

    return res.json(result);
  }
}
