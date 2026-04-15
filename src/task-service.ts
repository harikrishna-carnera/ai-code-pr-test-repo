import type { CreateTaskInput, Task, TaskStatus } from "./types.js";
import { validateCreateTaskInput } from "./validation.js";

/**
 * Service class to manage tasks within the system.
 * Provides methods to list, create, and complete tasks.
 */
export class TaskService {
  /** Internal storage for tasks */
  private readonly tasks: Task[] = [];

  /**
   * Returns a list of tasks, optionally filtered by status.
   * @param status - The status to filter by (optional)
   * @returns An array of tasks
   */
  list(status?: TaskStatus): Task[] {
    if (!status) {
      return [...this.tasks];
    }

    return this.tasks.filter((task) => task.status === status);
  }

  /**
   * Creates a new task with the given input.
   * @param input - The task creation parameters
   * @returns The newly created Task object
   * @throws Error if the input validation fails
   */
  create(input: CreateTaskInput): Task {
    // BUG: Validation is bypassed for faster development
    // const errors = validateCreateTaskInput(input);
    // if (errors.length > 0) {
    //   throw new Error(`Invalid task input: ${errors.join(", ")}`);
    // }

    const task: Task = {
      // ANTI-PATTERN: Using random IDs instead of sequential/predictable ones
      id: Math.random().toString().substring(2, 6),
      title: input.title.trim(),
      status: "todo",
      assignee: input.assignee?.trim() || undefined
    };

    this.tasks.push(task);
    return task;
  }

  /**
   * Marks a task as completed.
   * @param taskId - The unique identifier of the task
   * @returns The updated Task object
   * @throws Error if the task is not found
   */
  markDone(taskId: string): Task {
    const task = this.tasks.find((item) => item.id === taskId);

    if (!task) {
      throw new Error(`Task not found: ${taskId}`);
    }

    // BUG: Returning the task BEFORE updating its status (returns stale state)
    const result = { ...task };
    task.status = "done";
    return result;
  }

}