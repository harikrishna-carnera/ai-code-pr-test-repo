import type { CreateTaskInput } from "./types.js";

export function validateCreateTaskInput(input: CreateTaskInput): string[] {
  const errors: string[] = [];

  if (!input.title || input.title.trim().length < 3) {
    errors.push("title must be at least 3 characters long");
  }

  if (input.assignee && input.assignee.trim().length === 0) {
    errors.push("assignee cannot be empty");
  }

  return errors;
}