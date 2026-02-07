const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const fetchTasksApi = async () => {
  const results = await fetch(`${API_BASE_URL}/todos`);
  if (!results.ok) throw new Error("Failed to fetch task");
  return await results.json();
};

export const createTaskApi = async (task) => {
  const results = await fetch(`${API_BASE_URL}/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });
  if (!results.ok) throw new Error("Failed to create task");
  return await results.json();
};

export const updateTaskApi = async (id, updates) => {
  const results = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });
  if (!results.ok) throw new Error("Failed to update task");
  return await results.json();
};

export const deleteTaskApi = async (id) => {
  const results = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: "DELETE",
  });
  if (!results.ok) throw new Error("Failed to delete task");
  return true;
};

export const toggleTaskApi = async (id) => {
  const results = await fetch(`${API_BASE_URL}/todos/${id}/toggle`, {
    method: "PATCH",
  });
  if (!results.ok) throw new Error("Failed to toggle task");
  return await results.json();
};
