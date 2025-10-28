import React, { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import "./styles.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState({ search: "", period: "all", tag: "", priority: "" });

  const addTask = (task) => setTasks([...tasks, task]);
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
  const editTask = (updatedTask) =>
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));

  const filteredTasks = tasks.filter((task) => {
    const matchesName = task.title.toLowerCase().includes(filter.search.toLowerCase());
    const matchesDesc = task.description.toLowerCase().includes(filter.search.toLowerCase());
    const matchesTag = filter.tag ? task.tags.includes(filter.tag) : true;
    const matchesPriority = filter.priority ? task.priority === filter.priority : true;

    const now = new Date();
    const taskDate = new Date(task.date);
    let matchesPeriod = true;
    if (filter.period === "day") {
      matchesPeriod = taskDate.toDateString() === now.toDateString();
    } else if (filter.period === "week") {
      const diff = (taskDate - now) / (1000 * 60 * 60 * 24);
      matchesPeriod = diff >= 0 && diff <= 7;
    } else if (filter.period === "month") {
      matchesPeriod = taskDate.getMonth() === now.getMonth() && taskDate.getFullYear() === now.getFullYear();
    }

    return (matchesName || matchesDesc) && matchesTag && matchesPriority && matchesPeriod;
  });

  return (
    <div className="app">
      <h1>📋 Список справ</h1>
      <TaskForm onAdd={addTask} />
      <FilterBar filter={filter} setFilter={setFilter} />
      <TaskList tasks={filteredTasks} onDelete={deleteTask} onEdit={editTask} />
    </div>
  );
}

export default App;
