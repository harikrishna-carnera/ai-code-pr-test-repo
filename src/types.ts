export type TaskStatus = "todo" | "in_progress" | "done";

export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  assignee?: string;
};

export type CreateTaskInput = {
  title: string;
  assignee?: string;
};