
import React, { useState } from "react";
const FILTERS = {
  All: "all",
  ACTIVE: "active",
  COMPLETED: "completed",
};

const Home = () => {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(FILTERS.ALL);
  const addTask = () => {
    const text = taskText.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: Date.now(), text, completed: false }]);
    setTaskText("");
  };
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: t.completed } : t)),
    );
  };
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };
  const filteredTasks = tasks.filter((t) => {
    if (filter === FILTERS.ACTIVE) return !t.completed;
    if (filter === FILTERS.COMPLETED) return t.completed;
    return true;
  });
  const tabBase = "px-4 py-1 text-sm rounded-md border transition-colors ";
  const activeTab = "bg-blue-500 text-white border-blue-500";
  const inactiveTab =
    "bg-white text-gray-700 border-gray-200 hover:bg-gray-100";
  return (
    <div>
      <div className="bg-gray-100 h-200 flex justify-center w-full px-4">
        <div className="h-120 w-115 bg-white pt-6 pr-4 pb-6 pl-4 mt-20 shadow-2xl">
          <h1 className="font-extrabold tracking-tight text-[30px] text-center ">
            To-Do list
          </h1>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              className="flex border border-gray-200 w-70 h-10 rounded-lg mt-5 "
              placeholder="     Add a new task..."
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
            ></input>
            <button
              onclick={addTask}
              className="w-15 bg-blue-500 rounded-lg text-white mt-5"
            >
              Add
            </button>
          </div>
          <div className="flex gap-2 mb-4 rounded mt-6">
            <button
              onClick={() => setFilter(FILTERS.ACTIVE)}
              className={
                "$(tabBase)$ {filter === FILTERS.ACTIVE ? activeTab:inactiveTab } w-13 h-8 bg-blue-500 rounded text-white "
              }
            >
              All
            </button>
            <button
              onClick={() => setFilter(FILTERS.ACTIVE)}
              className={
                "$(tabBase)$ {filter === FILTERS.ACTIVE ? activeTab:inactiveTab} text-gray-500 w-15 h-8 rounded bg-gray-200  hover:bg-blue-500 hover:text-white"
              }
            >
              Active
            </button>
            <button
              onClick={() => setFilter(FILTERS.COMPLETED)}
              className={
                "$(tabBase)$ {filter ===FILTERS.COMPLETED ? activeTab:inactiveTab} text-gray-500 w-22 h-8 rounded bg-gray-200 hover:bg-blue-500 hover:text-white"
              }
            >
              Completed
            </button>
          </div>
          {filteredTasks.length === 0 && (
            <p className="text-center text-sm text-gray-500 mt-8">
              No tasks yet. Add one Above!
            </p>
          )}
          <ul className="space-y-2 mb-4 max-h-auto  overflow-y-auto">
            {filteredTasks.map((task) => (
              <li
                key={task.id}
                className="flex item-center justify-between px-3 py-2 rounded-lg h-12 bg-gray-100"
              >
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked="task.completed"
                    onChange={() => toggleTask(task.id)}
                    className="h-4 w-4 rounded border border-gray-300 text-blue-500 focus:ring-blue-400"
                  ></input>

                  <span
                    className={
                      'text-sm $ {task.completed ? "line-through text-gray-400":""}'
                    }
                  >
                    {task.text}
                  </span>
                </label>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-xs border w-12 h-5.5 mt-1.5 bg-red-100 text-red-600 rounded border-none"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
          <p className="text-center text-[11px] text-gray-500 mt-7">
            Powered by{""}{" "}
            <span className="text-blue-500 text-[11px]">Pinecone academy</span>
          </p>
        </div>
      </div>
    </div>
  );
};
export default Home;

