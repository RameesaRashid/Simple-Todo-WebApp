import { useState } from "react";
import "./Components/flatArray.jsx";


export default function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");

  const addTodo = () => {
    if (!task.trim()) return;

    setTodos([
      ...todos,
      { id: Date.now(), text: task, completed: false }
    ]);
    setTask("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-800 flex items-center justify-center">
      <div className="bg-gray-700 w-full max-w-lg rounded-xl shadow-lg p-10">

        <h1 className="text-2xl font-bold text-center text-white mb-4 border-b-2 pb-3">
          To-Do Web App
        </h1>

        <input
          type="text"
          placeholder="Search tasks"
          className="w-full mb-4 border rounded-xs bg-white border-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add your task"
            className="flex-1 border rounded-xs bg-white border-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button
            onClick={addTodo}
            className="bg-white text-black px-4 py-2 rounded-lg hover:bg-blue-200 cursor-pointer"
          >
            Add
          </button>
        </div>

        <ul className="mt-4 space-y-2">
          {filteredTodos.length === 0 ? (
            <li className="text-center text-gray-300">
              No tasks found
            </li>
          ) : (
            filteredTodos.map(todo => (
              <li
                key={todo.id}
                className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-xs"
              >
                <span
                  onClick={() => toggleTodo(todo.id)}
                  className={`cursor-pointer ${
                    todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {todo.text}
                </span>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="cursor-pointer text-red-400 hover:text-red-800 pb-1"
                >
                  ⨯
                </button>
              </li>
            ))
          )}
        </ul>

      </div>
    </div>
  );
}
