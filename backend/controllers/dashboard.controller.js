import Item from "../models/Item.js";
export const getStats = async (req, res) => {
  try {
    const [total, lost, found, open, returned] = await Promise.all(
      [{}, { reportType: "Lost" }, { reportType: "Found" }, { status: "Open" }, { status: "Returned" }]
        .map(q => Item.countDocuments(q)));
    res.json({ total, lost, found, open, returned });
  } catch (error) {
    const safeMessage = String(error.message || "")
      .replace(/mongodb(?:\+srv)?:\/\/\S+/gi, "[redacted URI]")
      .slice(0, 500);
    console.error("Dashboard database error", {
      name: error.name,
      code: error.code,
      codeName: error.codeName,
      message: safeMessage
    });
    res.status(503).json({ message: "Dashboard data is temporarily unavailable." });
  }
};
