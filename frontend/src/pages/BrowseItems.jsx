import { useEffect, useState } from "react";
import ItemList from "../components/ItemList.jsx";
import { getItems } from "../services/item.service.js";

export default function BrowseItems() {
  const [items, setItems] = useState(null);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setError("");
    setItems(null);
    getItems().then(data => { if (active) setItems(data); })
      .catch(e => { if (active) setError(e.message); });
    return () => { active = false; };
  }, [attempt]);
  const shown = (items || []).filter(i => (i.itemName || "").toLowerCase().includes(search.toLowerCase())
    && (!type || i.reportType === type) && (!category || i.category === category));
  return <>
    <h1>Browse items</h1>
    <div className="filters">
      <input aria-label="Search by item name" placeholder="Search by item name" value={search} onChange={e => setSearch(e.target.value)} />
      <select aria-label="Filter by report type" value={type} onChange={e => setType(e.target.value)}>
        <option value="">All types</option><option>Lost</option><option>Found</option></select>
      <select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {["Electronics","ID Card","Books","Bags","Accessories","Other"].map(c => <option key={c}>{c}</option>)}</select>
    </div>
    {error ? <div className="notice" role="alert"><p>{error}</p>
      <button onClick={() => setAttempt(n => n + 1)}>Try again</button></div>
      : items === null ? <p role="status">Loading reports…</p> : <ItemList items={shown} />}
  </>;
}
