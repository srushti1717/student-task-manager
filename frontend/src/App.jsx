import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");

  const API_URL = "http://localhost:5000/api/tasks";

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const taskData = { title, description };

    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(taskData),
        }
      );

      if (!response.ok) throw new Error("Task could not be saved");

      setTitle("");
      setDescription("");
      setEditingId(null);
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  // Edit task
  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditingId(task._id);
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Task could not be deleted");

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  // Mark task completed or pending
  const toggleTask = async (task) => {
    try {
      const response = await fetch(`${API_URL}/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...task,
          completed: !task.completed,
        }),
      });

      if (!response.ok) throw new Error("Task could not be updated");

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  return (
    <div className="app">
      <header>
        <h1>Student Task Manager</h1>
        <p>Organize your tasks. Stay productive.</p>
      </header>

      <main>
        <form onSubmit={handleSubmit} className="task-form">
          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Enter task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="submit">
            {editingId ? "Update Task" : "Add Task"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setTitle("");
                setDescription("");
              }}
            >
              Cancel
            </button>
          )}
        </form>

        <div className="task-heading">
          <h2>My Tasks ({tasks.length})</h2>

          <div className="filters">
            {["All", "Pending", "Completed"].map((item) => (
              <button
                key={item}
                className={filter === item ? "active-filter" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <p>No tasks found!</p>
        ) : (
          filteredTasks.map((task) => (
            <div className="task-card" key={task._id}>
              <div>
                <h3 className={task.completed ? "completed" : ""}>
                  {task.title}
                </h3>

                <p>{task.description}</p>

                <span>
                  {task.completed ? "Completed" : "Pending"}
                </span>
              </div>

              <div className="task-actions">
                <button onClick={() => toggleTask(task)}>
                  {task.completed ? "Undo" : "Complete"}
                </button>

                <button onClick={() => editTask(task)}>
                  Edit
                </button>

                <button onClick={() => deleteTask(task._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}

export default App;