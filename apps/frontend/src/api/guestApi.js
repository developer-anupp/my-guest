// api/guestApi.js

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

export async function saveGuest(payload) {
  const response = await fetch(`/api/guests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  console.log("API Response:", response);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to save registration");
  }

  return data;
}

export async function saveCheckIn(payload) {
  const response = await fetch(`/api/checkins`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to save check-in");
  }

  return response.json();
}
