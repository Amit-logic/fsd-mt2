import Item from "../models/Item.js";
export const getStats = async (req, res) => {
  try {
    const [total, lost, found, open, returned] = await Promise.all(
      [{}, { reportType: "Lost" }, { reportType: "Found" }, { status: "Open" }, { status: "Returned" }]
        .map(q => Item.countDocuments(q)));
    res.json({ total, lost, found, open, returned });
  } catch (e) { res.status(500).json({ message: e.message }); }
};