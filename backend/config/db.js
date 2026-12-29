import mongoose from "mongoose";
export default () => mongoose.connect(process.env.MONGO_URI, {
  dbName: "CampusLostFoundDB",
  serverSelectionTimeoutMS: 10000
});
