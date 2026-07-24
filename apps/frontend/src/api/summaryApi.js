export async function getSummary() {
  const response = await fetch("/api/frontoffice/summary");

  if (!response.ok) {
    throw new Error(`Failed to load summary (${response.status})`);
  }

  return await response.json();
}
