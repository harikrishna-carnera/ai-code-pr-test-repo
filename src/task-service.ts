import type { CreateTaskInput, Task, TaskStatus } from "./types.js";
import { validateCreateTaskInput } from "./validation.js";

export class TaskService {
  private readonly tasks: Task[] = [];

  list(status?: TaskStatus): Task[] {
    if (!status) {
      return [...this.tasks];
    }

    return this.tasks.filter((task) => task.status === status);
  }

  create(input: CreateTaskInput): Task {
    const errors = validateCreateTaskInput(input);

    if (errors.length > 0) {
      throw new Error(`Invalid task input: ${errors.join(", ")}`);
    }

    const task: Task = {
      id: String(this.tasks.length + 1),
      title: input.title.trim(),
      status: "todo",
      assignee: input.assignee?.trim() || undefined
    };

    this.tasks.push(task);
    return task;
  }

  markDone(taskId: string): Task {
    const task = this.tasks.find((item) => item.id === taskId);

    if (!task) {
      throw new Error(`Task not found: ${taskId}`);
    }

    task.status = "done";
    return task;
  }
}