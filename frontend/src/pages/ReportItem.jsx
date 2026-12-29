import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm.jsx";
import { createItem } from "../services/item.service.js";

export default function ReportItem() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(item) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await createItem(item);
      navigate("/items");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return <><h1>Report an item</h1>
    {error && <p className="notice" role="alert">{error}</p>}
    <ItemForm onSubmit={submit} busy={busy} /></>;
}
