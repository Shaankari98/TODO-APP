import React, { useState, useEffect } from "react";
import "./App.css"; // import our custom CSS

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  // Load from localStorage
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos) setTodos(savedTodos);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add new task
  const addTask = () => {
    if (task.trim() !== "") {
      setTodos([...todos, { text: task, completed: false }]);
      setTask("");
    }
  };

  // Delete task
  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  // Toggle complete
  const toggleComplete = (index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Apply filter
  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true;
  });

  return (
    <div className="app">
      <div className="todo-container">
        <h1>📝 To-Do List</h1>

        {/* Input */}
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>

        {/* Filters */}
        <div className="filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
          <button
            className={filter === "pending" ? "active" : ""}
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>
        </div>

        {/* Task List */}
        <ul className="task-list">
          {filteredTodos.map((todo, index) => (
            <li key={index} className="task">
              <span
                onClick={() => toggleComplete(index)}
                className={todo.completed ? "completed" : ""}
              >
                {todo.text}
              </span>
              <button onClick={() => deleteTask(index)}>❌</button>
            </li>
          ))}
        </ul>

        {filteredTodos.length === 0 && (
          <p className="empty">No tasks found. ✨</p>
        )}
      </div>
    </div>
  );
}

export default App;