
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  async function loadTasks() {
    try {
      const response = await fetch(API);
      const data = await response.json();
      if (response.ok) setTasks(data);
    } catch (error) {
      console.error("Could not load tasks:", error);
    }
  }

  async function loadStats() {
    try {
      const response = await fetch(`${API}/stats`);
      const data = await response.json();
      if (response.ok) setStats(data);
    } catch (error) {
      console.error("Could not load statistics:", error);
    }
  }

  useEffect(() => {
    loadTasks();
    loadStats();
  }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    const url = editingId ? `${API}/${editingId}` : API;
    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Something went wrong.");
        return;
      }

      setForm({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        dueDate: "",
      });

      setEditingId(null);
      loadTasks();
      loadStats();
    } catch (error) {
      alert("Unable to connect to the server.");
    }
  }

  function editTask(task) {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteTask(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        alert("Could not delete task.");
        return;
      }

      loadTasks();
      loadStats();
    } catch (error) {
      alert("Unable to connect to the server.");
    }
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">✿ TaskNest</h2>
        <p className="side-label">YOUR WORKSPACE</p>
        <p className="side-link active">▦ Dashboard</p>
        <p className="side-link">✓ My Tasks</p>
        <div className="sidebar-note">
          <span>🌷</span>
          <p>Small steps every day lead to big achievements.</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="greeting">YOUR PERSONAL WORKSPACE</p>
            <h1>Good day! 👋</h1>
            <p className="subtitle">Let's make today productive.</p>
          </div>
          <div className="profile">S</div>
        </header>

        <section className="stats-grid">
          <div className="stat-card lavender">
            <span>Total Tasks</span>
            <h2>{stats.total}</h2>
            <p>All your tasks</p>
          </div>
          <div className="stat-card peach">
            <span>Pending</span>
            <h2>{stats.pending}</h2>
            <p>Waiting to begin</p>
          </div>
          <div className="stat-card blue">
            <span>In Progress</span>
            <h2>{stats.inProgress}</h2>
            <p>Keep going!</p>
          </div>
          <div className="stat-card green">
            <span>Completed</span>
            <h2>{stats.completed}</h2>
            <p>Great work!</p>
          </div>
        </section>

        <section className="task-section">
          <div className="section-heading">
            <div>
              <h2>{editingId ? "Edit Task ✏️" : "Add a New Task ✨"}</h2>
              <p>Plan your work and stay organized.</p>
            </div>
          </div>

          <form className="task-form" onSubmit={handleSubmit}>
            <input
              name="title"
              placeholder="Task title *"
              value={form.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Add a description..."
              value={form.description}
              onChange={handleChange}
            />

            <div className="form-row">
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>

              <select name="status" value={form.status} onChange={handleChange}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-actions">
              <button className="primary-btn" type="submit">
                {editingId ? "Update Task" : "+ Add Task"}
              </button>

              {editingId && (
                <button
                  className="cancel-btn"
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm({
                      title: "",
                      description: "",
                      priority: "Medium",
                      status: "Pending",
                      dueDate: "",
                    });
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="task-section">
          <div className="section-heading">
            <div>
              <h2>My Tasks 📋</h2>
              <p>Everything you need to get done.</p>
            </div>
          </div>

          <div className="task-controls">
            <input
              placeholder="Search tasks..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="task-list">
            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <span>🌸</span>
                <h3>No tasks found</h3>
                <p>Add a task above to get started!</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <article className="task-card" key={task._id}>
                  <div className="task-details">
                    <h3>{task.title}</h3>
                    <p>{task.description || "No description added."}</p>
                    <div className="task-tags">
                      <span className={`status-tag ${task.status.toLowerCase().replace(" ", "-")}`}>
                        {task.status}
                      </span>
                      <span className={`priority-tag ${task.priority.toLowerCase()}`}>
                        {task.priority} Priority
                      </span>
                      {task.dueDate && (
                        <span className="date-tag">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="task-actions">
                    <button onClick={() => editTask(task)}>✏️ Edit</button>
                    <button onClick={() => deleteTask(task._id)}>🗑 Delete</button>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        <footer>Made with 💜 for a more organized you.</footer>
      </main>
    </div>
  );
}

export default App;
