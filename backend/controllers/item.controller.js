import Item from "../models/Item.js";
const run = fn => async (req, res) => {
  try { await fn(req, res); }
  catch (e) {
    const bad = e.name === "ValidationError" || e.name === "CastError";
    res.status(bad ? 400 : 500).json({ message: bad ? e.message : "Unable to complete the item request." });
  }
};
const send = (res, item) => item ? res.json(item) : res.status(404).json({ message: "Item not found" });
export const createItem = run(async (req, res) =>
  res.status(201).json(await Item.create({ ...req.body, status: "Open" })));
export const getItems = run(async (req, res) => res.json(await Item.find().sort({ createdAt: -1 })));
export const getItem = run(async (req, res) => send(res, await Item.findById(req.params.id)));
export const updateItem = run(async (req, res) => send(res,
  await Item.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })));
export const deleteItem = run(async (req, res) => send(res, await Item.findByIdAndDelete(req.params.id)));
