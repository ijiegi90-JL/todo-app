import { useState } from "react";

export default function multi() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = () => {
    if (text.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
    setText("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white w-[420px] rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-6">To-Do List</h1>

        <div className="flex gap-3 mb-6">
          <input
            className="flex-1 border rounded-md px-4 py-3 outline-none hover:border-blue-700 "
            placeholder="Add a new task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600"
          >
            Add
          </button>
        </div>

        <div className="flex gap-3 mb-6">
          {["all", "active", "completed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-md capitalize ${
                filter === f
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between bg-gray-50 p-4 rounded-md hover:bg-gray-100"
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-7 h-7 flex items-center justify-center  border rounded-md ${
                    todo.completed
                      ? "bg-blue-500 text-white"
                      : "border-blue-700 "
                  }`}
                >
                  <img src="./zuw.svg" />
                  {todo.completed && ""}
                </button>
                <span
                  className={`${
                    todo.completed ? "line-through text-gray-700" : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 bg-red-50 px-4 py-2 rounded-md hover:bg-red-100"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-6 text-gray-500">
          <span>
            {completedCount} of {todos.length} tasks completed
          </span>
          <button
            onClick={clearCompleted}
            className="text-red-500 hover:underline"
          >
            Clear Completed
          </button>
        </div>

        <p className="text-center text-sm text-gray-400 mt-6">
          Powered by <span className="text-blue-500">Pinecone academy</span>
        </p>
      </div>
    </div>
  );
}
