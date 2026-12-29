import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ReportItem from "./pages/ReportItem.jsx";
import BrowseItems from "./pages/BrowseItems.jsx";
import ItemDetails from "./pages/ItemDetails.jsx";

const ROLL_NO = "YOUR_ROLL_NUMBER";

export default function App() {
  return (<>
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/report" element={<ReportItem />} />
        <Route path="/items" element={<BrowseItems />} />
        <Route path="/items/:id" element={<ItemDetails />} />
      </Routes>
    </main>
    <footer>Amit Singh | Roll No: {ROLL_NO}</footer>
  </>);
}