import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";
import { getItem, updateItem, deleteItem } from "../services/item.service.js";
export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const fail = e => setError(e.message);
  useEffect(() => { getItem(id).then(setItem).catch(fail); }, [id]);
  if (error) return <p>{error}</p>;
  if (!item) return <p>Loading...</p>;
  return (<><h1>{item.itemName}</h1><StatusBadge status={item.status} />
    {["description","reportType","category","location","studentName","rollNumber","contactEmail"].map(k => <p key={k}><b>{k}:</b> {item[k]}</p>)}
    <p><b>reportDate:</b> {new Date(item.reportDate).toLocaleDateString()}</p>
    {["Claimed","Returned"].map(s => <button key={s} onClick={() => updateItem(id, { status: s }).then(setItem).catch(fail)}>Mark {s}</button>)}
    <button onClick={() => deleteItem(id).then(() => navigate("/items")).catch(fail)}>Delete report</button>
  </>);
}