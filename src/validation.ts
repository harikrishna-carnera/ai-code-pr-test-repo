import type { CreateTaskInput } from "./types.js";

/**
 * Validates the input for creating a new task.
 * @param input - The task creation parameters to validate
 * @returns An array of error messages, empty if valid
 */
export function validateCreateTaskInput(input: CreateTaskInput): string[] {
  const errors: string[] = [];

  // Title must be present and at least 3 characters long
  if (!input.title || input.title.trim().length < 3) {
    errors.push("title must be at least 3 characters long");
  }

  // Assignee is optional, but if provided, it cannot be empty strings
  if (input.assignee && input.assignee.trim().length === 0) {
    errors.push("assignee cannot be empty");
  }

  return errors;
}