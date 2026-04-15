/** Possible states for a task */
export type TaskStatus = "todo" | "in_progress" | "done";

/** Represents a task in the system */
export type Task = {
  /** Unique identifier for the task */
  id: string;
  /** Title or description of the task */
  title: string;
  /** Current status of the task */
  status: TaskStatus;
  /** User assigned to the task (optional) */
  assignee?: string;
};

/** Input data required to create a new task */
export type CreateTaskInput = {
  /** The title of the task (must be at least 3 characters) */
  title: string;
  /** The user who will be responsible for the task (optional) */
  assignee?: string;
};