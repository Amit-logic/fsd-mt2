import Item from "../models/Item.js";

const fields = ["itemName", "description", "reportType", "category", "location", "reportDate",
  "studentName", "rollNumber", "contactEmail", "status"];
function pickFields(body) {
  return Object.fromEntries(fields.filter(key => Object.hasOwn(body || {}, key)).map(key => [key, body[key]]));
}
const run = fn => async (req, res) => {
  try { await fn(req, res); }
  catch (e) {
    const bad = e.name === "ValidationError" || e.name === "CastError";
    res.status(bad ? 400 : 503).json({ message: bad ? e.message : "Item data is temporarily unavailable." });
  }
};
const send = (res, item) => item ? res.json(item) : res.status(404).json({ message: "Item not found" });
export const createItem = run(async (req, res) =>
  res.status(201).json(await Item.create({ ...pickFields(req.body), status: "Open" })));
export const getItems = run(async (req, res) => res.json(await Item.find().sort({ createdAt: -1 })));
export const getItem = run(async (req, res) => send(res, await Item.findById(req.params.id)));
export const updateItem = run(async (req, res) => {
  const changes = pickFields(req.body);
  if (!Object.keys(changes).length) return res.status(400).json({ message: "No valid changes supplied." });
  return send(res, await Item.findByIdAndUpdate(req.params.id, changes, { new: true, runValidators: true }));
});
export const deleteItem = run(async (req, res) => send(res, await Item.findByIdAndDelete(req.params.id)));
