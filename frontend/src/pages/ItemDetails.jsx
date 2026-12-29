import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";
import { getItem, updateItem, deleteItem } from "../services/item.service.js";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setItem(null);
    setError("");
    getItem(id).then(data => { if (active) setItem(data); })
      .catch(e => { if (active) setError(e.message); });
    return () => { active = false; };
  }, [id, attempt]);
  async function changeStatus(status) {
    setBusy(true);
    setError("");
    try { setItem(await updateItem(id, { status })); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  async function remove() {
    if (!window.confirm("Delete this report? This cannot be undone.")) return;
    setBusy(true);
    setError("");
    try { await deleteItem(id); navigate("/items"); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  return <>
    <Link to="/items">← Back to reports</Link>
    {error && <div className="notice" role="alert"><p>{error}</p>
      {!item && <button onClick={() => setAttempt(n => n + 1)}>Try again</button>}</div>}
    {!item ? !error && <p role="status">Loading report…</p> : <>
      <h1>{item.itemName}</h1><StatusBadge status={item.status} />
      {[["description","Description"],["reportType","Report type"],["category","Category"],["location","Location"],
        ["studentName","Student name"],["rollNumber","Roll number"],["contactEmail","Contact email"]]
        .map(([key, label]) => <p key={key}><b>{label}:</b> {item[key]}</p>)}
      <p><b>Report date:</b> {new Date(item.reportDate).toLocaleDateString()}</p>
      {["Claimed","Returned"].filter(s => s !== item.status).map(s =>
        <button disabled={busy} key={s} onClick={() => changeStatus(s)}>Mark {s}</button>)}
      <button disabled={busy} className="danger" onClick={remove}>Delete report</button>
    </>}
  </>;
}
