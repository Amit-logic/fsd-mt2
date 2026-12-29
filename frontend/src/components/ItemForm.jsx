import { useState } from "react";
const fields = [["itemName","Item name"],["description","Description"],["location","Location"],["reportDate","Date","date"],["studentName","Your name"],["rollNumber","Roll number"],["contactEmail","Contact email","email"]];
const selects = [["reportType","Report type",["Lost","Found"]],["category","Category",["Electronics","ID Card","Books","Bags","Accessories","Other"]]];
export default function ItemForm({ onSubmit }) {
  const [form, setForm] = useState({ reportType: "Lost", category: "Electronics" });
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit(form); }}>
      {selects.map(([name, label, options]) => (
        <label key={name}>{label}<select name={name} value={form[name]} onChange={change}>
          {options.map(o => <option key={o}>{o}</option>)}</select></label>))}
      {fields.map(([name, label, type = "text"]) => (
        <label key={name}>{label}<input name={name} type={type} required value={form[name] || ""} onChange={change} /></label>))}
      <button>Submit report</button>
    </form>
  );
}