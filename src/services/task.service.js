import { randomUUID } from "crypto";
import { parseCSV } from "../utils/csvParser.js";

let tasks = [];

let snapshot = [];

export class TaskService {
  checkIdExists(id) {
    const found = tasks.find((task) => task.id === id);

    return found;
  }

  // create task

  create(description, title) {
    const task = {
      id: randomUUID(),
      description,
      title,
      completed_at: null,
      created_at: new Date(),
      deleted_at: null,
    };

    tasks.push(task);

    return task;
  }

  // list tasks

  list(page = 1, limit = 20) {
    const currentPage = Number.isInteger(page) && page > 0 ? page : 1;
    const pageSize = Number.isInteger(limit) && limit > 0 ? limit : 20;

    const total = tasks.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const offset = (currentPage - 1) * pageSize;
    const data = tasks.slice(offset, offset + pageSize);

    return {
      data,
      pagination: {
        page: currentPage,
        limit: pageSize,
        total,
        totalPages,
      },
    };
  }
  // find task

  findById(id) {
    const taskFound = tasks.find((task) => task.id === id);

    return taskFound;
  }

  // delete task

  delete(id) {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) return null;

    const deletedTask = tasks[index];
    tasks.splice(index, 1);

    return deletedTask;
  }
  // edit task

  edit(id, title, description) {
    const task = this.checkIdExists(id);

    if (!task) return "task not found";
    if (task.title) {
      task.title = title;
    }
    if (task.description) {
      task.description = description;
    }

    return task;
  }

  //complete Task
  completeTask(id) {
    const task = this.checkIdExists(id);

    if (!task) return "task not found";

    task.completed_at = new Date();

    return task;
  }

  async importFiles(file) {
    try {
      const records = await parseCSV(file.buffer);

      snapshot = [...tasks];

      for (const row of records) {
        this.upsertTask(row);
      }
    } catch (error) {
      tasks.length = 0;
      tasks.push(...snapshot);
    }
  }

  upsertTask(data) {
    const existingTask = tasks.find((t) => t.title === data.title);

    if (existingTask) {
      existingTask.title = data.title;
    } else {
      this.create(data.title, data.description);
    }
  }
}
