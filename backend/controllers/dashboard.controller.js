import Item from "../models/Item.js";
export const getStats = async (req, res) => {
  try {
    const [total, lost, found, open, returned] = await Promise.all(
      [{}, { reportType: "Lost" }, { reportType: "Found" }, { status: "Open" }, { status: "Returned" }]
        .map(q => Item.countDocuments(q)));
    res.json({ total, lost, found, open, returned });
  } catch (error) {
    console.error("Dashboard database error", {
      name: error.name,
      code: error.code,
      codeName: error.codeName
    });
    res.status(503).json({ message: "Dashboard data is temporarily unavailable." });
  }
};
