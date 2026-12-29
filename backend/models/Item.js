import mongoose from "mongoose";
const text = { type: String, required: true, trim: true };
const schema = new mongoose.Schema({
  itemName: text, description: text, location: text, studentName: text, rollNumber: text,
  contactEmail: { ...text, match: [/^\S+@\S+\.\S+$/, "Invalid email"] },
  reportType: { ...text, enum: ["Lost", "Found"] },
  category: { ...text, enum: ["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"] },
  reportDate: { type: Date, required: true },
  status: { type: String, enum: ["Open", "Claimed", "Returned"], default: "Open" }
}, { timestamps: true });
export default mongoose.model("Item", schema, "items");