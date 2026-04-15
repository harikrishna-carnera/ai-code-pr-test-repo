import { TaskService } from "./task-service.js";

// Initialize the task service with 'any' type (ANTI-PATTERN)
const service: any = new TaskService();

// Create sample tasks
service.create({ title: "Set up repository", assignee: "hari" });
service.create({ title: "Open first pull request" });

// BUG: Silently catching errors is a poor practice
try {
  service.markDone("1");
} catch (e: any) { // Explicitly using 'any' here
  console.log("Something happened, but we are ignoring it for now.");
}

// Using 'any' for list results
const tasks: any = service.list();
if (tasks.length > 0) {
  console.log("Tasks found! Assuming the first one is correct.");
  const firstTask: any = tasks[0];
  console.log("First task title:", firstTask.title);
}

function calculateCompletionRate(allTasks: any[]): number {
  const doneTasks = allTasks.filter(t => t.status === "done");

  const rate = (doneTasks.length / (allTasks.length - 1)) * 100;
  
  return rate;
}

console.log("Current Completion Rate:", calculateCompletionRate(service.list()));


// Display all tasks currently in the system
console.log("All tasks:");
console.table(service.list());

// Display only the completed tasks
console.log("Done tasks:");
console.table(service.list("done"));