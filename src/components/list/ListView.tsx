import { useState } from "react";
import type { Task } from "../../types/task";

interface Props {
  tasks: Task[];
}

type SortKey = "title" | "priority" | "dueDate";

function ListView({ tasks }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("title");
  const [ascending, setAscending] = useState(true);

  const sortedTasks = [...tasks].sort((a, b) => {
    let valueA = a[sortKey];
    let valueB = b[sortKey];

    if (valueA < valueB) return ascending ? -1 : 1;
    if (valueA > valueB) return ascending ? 1 : -1;
    return 0;
  });

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setAscending(!ascending);
    } else {
      setSortKey(key);
      setAscending(true);
    }
  }

  return (
    <div className="overflow-auto max-h-[70vh]">
      <table className="w-full text-sm border border-gray-700">
        <thead className="bg-gray-800">
          <tr>
            <th
              className="p-2 cursor-pointer"
              onClick={() => handleSort("title")}
            >
              Title
            </th>

            <th
              className="p-2 cursor-pointer"
              onClick={() => handleSort("priority")}
            >
              Priority
            </th>

            <th
              className="p-2 cursor-pointer"
              onClick={() => handleSort("dueDate")}
            >
              Due Date
            </th>

            <th className="p-2">Assignee</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {sortedTasks.map((task) => (
            <tr key={task.id} className="border-t border-gray-700">
              <td className="p-2">{task.title}</td>
              <td className="p-2">{task.priority}</td>
              <td className="p-2">{task.dueDate}</td>
              <td className="p-2">{task.assignee}</td>
              <td className="p-2">{task.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListView;