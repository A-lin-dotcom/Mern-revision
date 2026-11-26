import { useEffect, useState } from "react";
import './App.css'
const API = "http://localhost:3000/api/tasks";
function App() {
   const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    async function fetchTasks() {
        const response = await fetch(API);
        const data = await response.json();

        setTasks(data);
    }

    useEffect(() => {
        fetchTasks();
    }, []);

    async function addTask(e) {
        e.preventDefault();

        if (!title.trim()) return;

        await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        setTitle("");
        fetchTasks();
    }

    async function toggleTask(task) {
        await fetch(`${API}/${task._id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                completed: !task.completed
            })
        });

        fetchTasks();
    }

    async function deleteTask(id) {
        await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        fetchTasks();
    }

  return (
    <>
    <div>
            <h1>My Task Manager</h1>

            <form onSubmit={addTask}>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a task"
                />

                <button type="submit">
                    Add Task
                </button>
            </form>

            {tasks.map((task) => (
                <div key={task._id}>
                    <span>
                        {task.completed ? "✅ " : "⬜ "}
                        {task.title}
                    </span>

                    <button onClick={() => toggleTask(task)}>
                        Toggle
                    </button>

                    <button onClick={() => deleteTask(task._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>

    </>
  )}   

export default App
