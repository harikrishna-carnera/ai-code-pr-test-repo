/**
 * Entry point for the task management demonstration.
 * This script showcases the basic functionality of the TaskService.
 */

import { TaskService } from "./task-service.js";

// Initialize the task service
const service = new TaskService();

// Create sample tasks
service.create({ title: "Set up repository", assignee: "hari" });
service.create({ title: "Open first pull request" });

// Mark a task as completed (ID 1 corresponds to "Set up repository")
service.markDone("1");

// Display all tasks currently in the system
console.log("All tasks:");
console.table(service.list());

// Display only the completed tasks
console.log("Done tasks:");
console.table(service.list("done"));