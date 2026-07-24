const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

export async function getWorkQueue() {
  const response = await fetch(`${API_BASE_URL}/frontoffice/workqueue`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load work queue.");
  }

  return data;
}
