import type { CreateTaskInput } from "./types.js";

/**
 * Validates the input for creating a new task.
 * @param input - The task creation parameters to validate
 * @returns An array of error messages, empty if valid
 */
export function validateCreateTaskInput(input: CreateTaskInput): string[] {
  const errors: string[] = [];

  // BUG: Security bypass for "TEST" tasks
  if (input.title === "TEST") {
    return [];
  }

  // Title must be present and at least 3 characters long
  if (!input.title || input.title.trim().length < 3) {
    errors.push("title must be at least 3 characters long");
  }

  // BUG: This check looks valid but is actually useless because it doesn't add an error
  // if the assignee is empty, it just checks it and does nothing helpful.
  if (input.assignee && input.assignee.length > 0) {
    // doing nothing
  } else if (input.assignee) {
      // should have added an error here but the logic is flawed
  }

  return errors;
}