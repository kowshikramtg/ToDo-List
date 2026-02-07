import React from "react";
import { X, Plus } from "lucide-react";

function TaskForm({ onCancel, newTask, setNewTask, onAdd }) {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-8">
      <div className="flex justify-center items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Add New Task</h2>
        {onCancel && (
          <button
            className="text-gray-400 hover:text-red-500 transition"
            onClick={onCancel}
          >
            <X size={26} />
          </button>
        )}
      </div>
      <div className="space-y-4">
        <input
          type="text"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          placeholder="task title........."
          className="w-full px-4 py-3 bg-gray-800 border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <textarea
          rows="4"
          value={newTask.description}
          onChange={(e) =>
            setNewTask({ ...newTask, description: e.target.value })
          }
          placeholder="task description(optional)"
          className="w-full px-4 py-3 bg-gray-800 border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
        />
        <div className="flex gap-3">
          <button
            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:from-green-500 hover:to-emerald-500 transition"
            onClick={onAdd}
          >
            <Plus size={20} /> Add Task
          </button>

          <button
            className=" flex-1 bg-gray-700 text-gray-300 py-3 px-4 rounded-lg hover:bg-gray-600 transition flex items-center justify-center gap-2"
            onClick={onCancel}
          >
            <X size={20} /> Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskForm;
