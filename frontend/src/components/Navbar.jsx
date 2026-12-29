import { NavLink } from "react-router-dom";
export default function Navbar() {
  return (<nav><strong>Campus Lost and Found</strong>
    <NavLink to="/">Dashboard</NavLink><NavLink to="/report">Report item</NavLink><NavLink to="/items">Browse items</NavLink>
  </nav>);
}