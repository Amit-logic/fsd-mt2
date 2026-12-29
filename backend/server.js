import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
import { describeConnectionError } from "./config/db-errors.js";
import mongoose from "mongoose";

const port = process.env.PORT || 5000;

async function connectWithRetry() {
  try {
    await connectDB();
    console.log("Database connected");
    try {
      const { authInfo } = await mongoose.connection.db.admin().command({ connectionStatus: 1 });
      console.log("Database authorization roles", JSON.stringify(authInfo?.authenticatedUserRoles || []));
    } catch {
      console.log("Database authorization roles unavailable");
    }
  } catch (error) {
    console.error(describeConnectionError(error));
    setTimeout(connectWithRetry, 10000);
  }
}

app.listen(port, () => console.log("Server on " + port));
if (process.env.MONGO_URI) connectWithRetry();
else console.error("MONGO_URI is not configured. API requests will return 503.");
