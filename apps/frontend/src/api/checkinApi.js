const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

export async function getActiveCheckInByRoom(roomId) {
  const response = await fetch(
    `${API_BASE_URL}/frontoffice/checkins/by-room/${roomId}`,
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load check-in.");
  }

  return data;
}
