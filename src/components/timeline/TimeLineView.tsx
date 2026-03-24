import type { Task } from "../../types/task";

interface Props {
  tasks: Task[];
}

function TimelineView({ tasks }: Props) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[900px]">

        {/* Title */}
        <h2 className="mb-4 font-semibold">
          Timeline (Current Month)
        </h2>

        {/* Timeline Rows */}
        {tasks.slice(0, 20).map((task) => (
          <div key={task.id} className="flex items-center mb-3">

            {/* Task Name */}
            <div className="w-40 text-sm">
              {task.title}
            </div>

            {/* Timeline Bar Container */}
            <div className="flex-1 bg-gray-800 h-4 rounded relative">

              {/* Task Bar */}
              <div
                className="bg-blue-500 h-4 rounded"
                style={{
                  width: `${Math.random() * 80 + 20}%`,
                }}
              ></div>
            </div>

            {/* Due Date */}
            <div className="w-28 text-xs text-gray-400 ml-2">
              {task.dueDate}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default TimelineView;