import { request } from "./item.service.js";
export const getStats = () => request("/api/dashboard");