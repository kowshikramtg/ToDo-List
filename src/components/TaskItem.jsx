import React from "react";
import EditTaskForm from "./EditTaskForm.jsx";
import { Check, Edit2, Trash2 } from "lucide-react";

function TaskItem({
  task,
  editingTask,
  setEditingTask,
  updateTask,
  deleteTask,
  toggleTask,
}) {
  return (
    <div
      className={`bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-6 transition duration-300 hover:shadow-xl hover:border-gray-600 ${task.completed ? "opacity-70" : ""}`}
    >
      {editingTask === task._id ? (
        <EditTaskForm
          task={task}
          onSave={(updated) => updateTask(task._id, updated)}
          onCancel={() => setEditingTask(null)}
        />
      ) : (
        <div className="flex items-center justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <button
              className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-center transition-duration-300 hover:border-green-500 ${task.completed ? "bg-green-500 border-green-500 hover:bg-green-600" : "border-gray-400 hover:border-green-500"}`}
              onClick={() => toggleTask(task._id)}
            >
              {task.completed && <Check size={16} className="text-white" />}
            </button>

            <div className="flex-1">
              <h3
                className={`text-lg font-medium ${task.completed ? "text-gray-400 line-through" : "text-white"}`}
              >
                {task.title}
              </h3>
              {task.description && (
                <p
                  className={`mt-1 ${task.completed ? "text-gray-500" : "text-gray-300"}`}
                >
                  {task.description}
                </p>
              )}
              <p className="text-sm text-gray-500 mt-2">
                Created: {new Date(task.createdAt).toLocaleDateString()}
                {task.updatedAt !== task.createdAt && (
                  <span>
                    Updated: {new Date(task.updatedAt).toLocaleDateString()}
                  </span>
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 ml-4">
            <button
              className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition duration-200"
              onClick={() => {
                setEditingTask(task._id);
              }}
            >
              <Edit2 size={18} />
            </button>

            <button
              className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition duration-200"
              onClick={() => deleteTask(task._id)}
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskItem;
