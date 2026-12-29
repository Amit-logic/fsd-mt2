export const API = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
export async function request(path, method = "GET", body) {
  const res = await fetch(API + path, {
    method, headers: { "Content-Type": "application/json" }, body: body && JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}
export const getItems = () => request("/api/items");
export const getItem = id => request(`/api/items/${id}`);
export const createItem = item => request("/api/items", "POST", item);
export const updateItem = (id, changes) => request(`/api/items/${id}`, "PUT", changes);
export const deleteItem = id => request(`/api/items/${id}`, "DELETE");
