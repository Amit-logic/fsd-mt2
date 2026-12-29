import { useEffect, useState } from "react";
import { getStats } from "../services/dashboard.service.js";
const labels = { total: "Total reports", lost: "Lost items", found: "Found items", open: "Open reports", returned: "Returned items" };
export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { getStats().then(setStats).catch(e => setError(e.message)); }, []);
  if (error) return <p>{error}</p>;
  if (!stats) return <p>Loading...</p>;
  return (<><h1>Dashboard</h1><div className="stats">
    {Object.entries(labels).map(([k, label]) => <div key={k}><b>{stats[k]}</b>{label}</div>)}
  </div></>);
}