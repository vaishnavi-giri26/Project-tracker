import { useState } from "react";
import { generateTasks } from "./data/generateTasks";
import KanbanBoard from "./components/kanban/KanbanBoard";
import ListView from "./components/list/ListView.tsx";
import TimelineView from "./components/timeline/TimeLineView";

function App() {
  const [view, setView] = useState<"kanban" | "list" | "timeline">("kanban");

  const tasks = generateTasks(500);

  return (
    <div className="bg-black text-white p-6 min-h-screen">
      
      {/* Title */}
      <h1 className="text-3xl font-bold mb-6">
        Project Tracker
      </h1>

      {/* View Switch */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setView("kanban")}
          className="bg-gray-700 px-3 py-1 rounded hover:bg-gray-600"
        >
          Kanban
        </button>

        <button
          onClick={() => setView("list")}
          className="bg-gray-700 px-3 py-1 rounded hover:bg-gray-600"
        >
          List
        </button>

        <button
          onClick={() => setView("timeline")}
          className="bg-gray-700 px-3 py-1 rounded hover:bg-gray-600"
        >
          Timeline
        </button>
      </div>

      {/* Views */}
      {view === "kanban" && <KanbanBoard tasks={tasks} />}
      {view === "list" && <ListView tasks={tasks} />}
      {view === "timeline" && <TimelineView tasks={tasks} />}
    </div>
  );
}

export default App;