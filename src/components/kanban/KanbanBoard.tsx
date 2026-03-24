import type { Task } from "../../types/task";

interface Props {
  tasks: Task[];
}

const columns = [
  { key: "todo", title: "To Do" },
  { key: "in-progress", title: "In Progress" },
  { key: "review", title: "Review" },
  { key: "done", title: "Done" },
];

function KanbanBoard({ tasks }: Props) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {columns.map((col) => {
        const filteredTasks = tasks.filter(
          (task) => task.status === col.key
        );

        return (
          <div key={col.key} className="bg-gray-800 p-4 rounded">
            
            {/* Column Header */}
            <h2 className="font-semibold mb-3">
              {col.title} ({filteredTasks.length})
            </h2>

            {/* Task Cards */}
            <div className="space-y-3 max-h-[70vh] overflow-y-auto">
              {filteredTasks.length === 0 ? (
                <p className="text-gray-400 text-sm">
                  No tasks
                </p>
              ) : (
                filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-gray-700 p-3 rounded shadow"
                  >
                    {/* Title */}
                    <p className="font-medium mb-2">
                      {task.title}
                    </p>

                    {/* Priority + Assignee */}
                    <div className="flex justify-between text-xs">
                      <span className="px-2 py-1 bg-gray-600 rounded">
                        {task.priority}
                      </span>

                      <span className="px-2 py-1 bg-gray-600 rounded">
                        {task.assignee}
                      </span>
                    </div>

                    {/* Due Date */}
                    <p className="text-xs mt-2 text-gray-400">
                      Due: {task.dueDate}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default KanbanBoard;