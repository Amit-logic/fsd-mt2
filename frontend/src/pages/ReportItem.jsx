import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm.jsx";
import { createItem } from "../services/item.service.js";
export default function ReportItem() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const submit = item => createItem(item).then(() => navigate("/items")).catch(e => setError(e.message));
  return (<><h1>Report an item</h1>{error && <p>{error}</p>}<ItemForm onSubmit={submit} /></>);
}