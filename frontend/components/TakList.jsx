import { useState, useEffect } from "react";
import { api } from "../services/api";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => {
    const res = await api.get("/tasks/");
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    await api.post("/tasks/", { title });
    setTitle("");
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="card">
      <div className="input-group">
        <input
          type="text"
          placeholder="Write a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="task-list">
        {tasks.length === 0 ? (
          <p className="no-tasks">No tasks yet. Add one! 😊</p>
        ) : (
          tasks.map((task) => (
            <li key={task.id} className="task-item">
              {task.title}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
