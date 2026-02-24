import { randomUUID } from "crypto";

let tasks = [];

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

  list() {
    return tasks;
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
}
