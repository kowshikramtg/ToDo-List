import React, { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import FilterButton from "./components/FilterButton.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskForm from "./components/TaskForm.jsx";
import Stats from "./components/Stats.jsx";
import {
  fetchTasksApi,
  createTaskApi,
  updateTaskApi,
  deleteTaskApi,
  toggleTaskApi,
} from "./api/taskApi.js";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await fetchTasksApi();
      setTasks(data);
    } catch (error) {
      console.log("Error fetching", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const createTask = async () => {
    if (!newTask.title.trim()) return;
    try {
      const data = await createTaskApi(newTask);
      setTasks([...tasks, data]);
      setNewTask({ title: "", description: "" });
      setShowForm(false);
    } catch (error) {
      console.log("Error creating", error);
    }
  };

  const updateTask = async (id, updates) => {
    try {
      const data = await updateTaskApi(id, updates);
      setTasks(tasks.map((t) => (t._id === id ? data : t)));
      setEditingTask(null);
    } catch (error) {
      console.log("Error updating", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await deleteTaskApi(id);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (error) {
      console.log("Error deleting", error);
    }
  };

  const toggleTask = async (id) => {
    try {
      const updated = await toggleTaskApi(id);
      setTasks(tasks.map((t) => (t._id === id ? updated : t)));
    } catch (error) {
      console.log("Error creating", error);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8">
      <div className="max-w-4xl mx-auto">
        <Header />

        <Stats {...stats} />
        <div className="flex justify-end mb-4">
          <button
            className="px-4 py-2 bg-green-700 text-white rounded-lg shadow-lg hover:bg-green-900 transition duration-300"
            onClick={() => {
              setShowForm(true);
            }}
          >
            + Add New Task
          </button>
        </div>
        <FilterButton filter={filter} setFilter={setFilter} />
        <TaskList
          tasks={filteredTasks}
          loading={loading}
          editingTask={editingTask}
          setEditingTask={setEditingTask}
          updateTask={updateTask}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      </div>

      {/* conditional rendering of TaskForm */}
      {showForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur[10px] flex items-center justify-center z-50">
          <div className="w-full max-w-3xl px-8">
            <TaskForm
              newTask={newTask}
              setNewTask={setNewTask}
              onAdd={createTask}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
