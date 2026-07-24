const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

export async function getRooms() {
  const response = await fetch(`${API_BASE_URL}/frontoffice/rooms`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load rooms.");
  }

  return data;
}

export async function markRoomCleaned(roomId) {
  const response = await fetch(`/api/frontoffice/rooms/${roomId}/cleaned`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Unable to mark room as cleaned.");
  }

  return await response.json();
}
