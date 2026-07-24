const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

export async function saveGuest(payload) {
  const response = await fetch(`${API_BASE_URL}/guests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to save guest.");
  }

  return data;
}

export async function saveCheckIn(payload) {
  const response = await fetch(`${API_BASE_URL}/frontoffice/checkins`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to save check-in.");
  }

  return data;
}
