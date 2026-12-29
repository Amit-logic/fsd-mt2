import { useEffect, useState } from "react";
import ItemList from "../components/ItemList.jsx";
import { getItems } from "../services/item.service.js";
export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  useEffect(() => { getItems().then(setItems).catch(e => setError(e.message)); }, []);
  const shown = items.filter(i => i.itemName.toLowerCase().includes(search.toLowerCase())
    && (!type || i.reportType === type) && (!category || i.category === category));
  return (<><h1>Browse items</h1>{error && <p>{error}</p>}
    <div className="filters">
      <input placeholder="Search by item name" value={search} onChange={e => setSearch(e.target.value)} />
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="">All types</option><option>Lost</option><option>Found</option></select>
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {["Electronics","ID Card","Books","Bags","Accessories","Other"].map(c => <option key={c}>{c}</option>)}</select>
    </div><ItemList items={shown} /></>);
}