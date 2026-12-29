export const API = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export async function request(path, method = "GET", body) {
  let res;
  try {
    res = await fetch(API + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new Error("Cannot reach the server. Check your connection and try again.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) {
    throw new Error(res.status >= 500
      ? "The service is temporarily unavailable. Please try again."
      : data?.message || "The request could not be completed.");
  }
  return data;
}
export const getItems = () => request("/api/items");
export const getItem = id => request("/api/items/" + encodeURIComponent(id));
export const createItem = item => request("/api/items", "POST", item);
export const updateItem = (id, changes) => request("/api/items/" + encodeURIComponent(id), "PUT", changes);
export const deleteItem = id => request("/api/items/" + encodeURIComponent(id), "DELETE");
