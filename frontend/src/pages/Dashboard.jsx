import { useEffect, useState } from "react";
import { getStats } from "../services/dashboard.service.js";

const labels = { total: "Total reports", lost: "Lost items", found: "Found items", open: "Open reports", returned: "Returned items" };
export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setError("");
    setStats(null);
    getStats().then(data => { if (active) setStats(data); })
      .catch(e => { if (active) setError(e.message); });
    return () => { active = false; };
  }, [attempt]);
  return <>
    <h1>Dashboard</h1>
    {error ? <div className="notice" role="alert"><p>{error}</p>
      <button onClick={() => setAttempt(n => n + 1)}>Try again</button></div>
      : stats ? <div className="stats">
        {Object.entries(labels).map(([key, label]) => <div key={key}><b>{stats[key]}</b>{label}</div>)}
      </div> : <p role="status">Loading dashboard…</p>}
  </>;
}
