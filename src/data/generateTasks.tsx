import type{ Task, Status, Priority } from "../types/task";

const statuses: Status[] = ["todo", "in-progress", "review", "done"];
const priorities: Priority[] = ["low", "medium", "high", "critical"];
const assignees = ["A", "B", "C", "D", "E", "F"];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(): string {
  const start = new Date(2026, 2, 1).getTime();
  const end = new Date(2026, 2, 30).getTime();
  const date = new Date(start + Math.random() * (end - start));
  return date.toISOString().split("T")[0];
}

export function generateTasks(count: number): Task[] {
  const tasks: Task[] = [];

  for (let i = 0; i < count; i++) {
    tasks.push({
      id: String(i),
      title: `Task ${i + 1}`,
      assignee: randomItem(assignees),
      status: randomItem(statuses),
      priority: randomItem(priorities),
      dueDate: randomDate(),
      startDate: Math.random() > 0.3 ? randomDate() : undefined,
    });
  }

  return tasks;
}