import "./App.css";
import { useState, useEffect } from "react"
function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved =
      localStorage.getItem("tasks");

    return saved
      ? JSON.parse(saved)
      : [];
  });
  function addTask() {

    if(task.trim()==="") return;

    setTasks(
      [...tasks, task]
    );

    setTask("");
  }

  function deleteTask(index) {

    const updated =
      tasks.filter(
        (_, i) => i !== index
      );

    setTasks(updated);
  }

  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);

  return (
  <div className="container">
    <h1>Todo App</h1>

    <div className="input-section">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />

      <button
        className="add-btn"
        onClick={addTask}
      >
        Add
      </button>
    </div>

    {tasks.map((t, index) => (
      <div
        className="task-item"
        key={index}
      >
        <h2>{t}</h2>

        <button
          className="delete-btn"
          onClick={() => deleteTask(index)}
        >
          Delete
        </button>
      </div>
    ))}
  </div>
);

}
export default App;
