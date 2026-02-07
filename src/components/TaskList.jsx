// import React, { useState, useEffect } from 'react';
import TaskItem from "./TaskItem.jsx";

function TaskList({
  tasks,
  editingTask,
  setEditingTask,
  updateTask,
  deleteTask,
  toggleTask,
}) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-400 text-lg">NO tasks found, try adding one!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          editingTask={editingTask}
          setEditingTask={setEditingTask}
          updateTask={updateTask}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
