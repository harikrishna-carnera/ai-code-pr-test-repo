import { TaskService } from "./task-service.js";

const service = new TaskService();

service.create({ title: "Set up repository", assignee: "hari" });
service.create({ title: "Open first pull request" });
service.markDone("1");

console.log("All tasks:");
console.table(service.list());

console.log("Done tasks:");
console.table(service.list("done"));