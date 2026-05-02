import React, { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  const config = {
    headers: { "x-token": token },
  };

  const loadTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks", config);
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();

    socket.on("taskUpdated", () => {
      loadTasks();
    });

    return () => socket.off("taskUpdated");
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    await axios.post("http://localhost:5000/api/tasks", { title }, config);

    setTitle("");
    loadTasks();
  };

  const updateTask = async (id, status) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      { status },
      config,
    );
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, config);
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div
      className="min-vh-100 py-5"
      style={{
        background: "linear-gradient(to right, #667eea, #764ba2)",
      }}
    >
      <div className="container">
        {/* Header */}
        <div className="card shadow-lg border-0 rounded-4 mb-4">
          <div className="card-body d-flex justify-content-between align-items-center flex-wrap">
            <div>
              <h2 className="fw-bold mb-1 text-primary">Task Dashboard</h2>
              <p className="text-muted mb-0">Manage your daily tasks easily</p>
            </div>

            <button
              className="btn btn-danger px-4 mt-3 mt-md-0"
              onClick={logout}
            >
              Logout
            </button>
          </div>
        </div>

        {/* Add Task */}
        <div className="card shadow border-0 rounded-4 mb-4">
          <div className="card-body">
            <div className="input-group">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Enter new task..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <button className="btn btn-primary px-4" onClick={addTask}>
                Add Task
              </button>
            </div>
          </div>
        </div>

        {/* Task Cards */}
        <div className="row">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <div className="col-md-4 mb-4" key={task._id}>
                <div className="card shadow-sm border-0 rounded-4 h-100">
                  <div className="card-body">
                    <h5 className="fw-bold text-dark">{task.title}</h5>

                    <span
                      className={`badge mb-3 ${
                        task.status === "Completed"
                          ? "bg-success"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {task.status}
                    </span>

                    <div className="d-grid gap-2">
                      {task.status !== "Completed" && (
                        <button
                          className="btn btn-success"
                          onClick={() => updateTask(task._id, "Completed")}
                        >
                          Complete
                        </button>
                      )}

                      <button
                        className="btn btn-outline-danger"
                        onClick={() => deleteTask(task._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-white mt-5">
              <h4>No Tasks Available</h4>
              <p>Add your first task now.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
