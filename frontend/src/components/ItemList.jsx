import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";
export default function ItemList({ items }) {
  if (!items.length) return <p>No items found.</p>;
  return (<ul>{items.map(i => (
    <li key={i._id}><Link to={`/items/${i._id}`}>{i.itemName}</Link>
      <span>{i.reportType}, {i.category}, {i.location}</span><StatusBadge status={i.status} /></li>))}</ul>);
}