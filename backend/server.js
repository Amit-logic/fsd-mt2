import "dotenv/config";
import { createHash } from "node:crypto";
import mongoose from "mongoose";
import app from "./app.js";
import connectDB from "./config/db.js";
import { describeConnectionError } from "./config/db-errors.js";

const port = process.env.PORT || 5000;

async function connectWithRetry() {
  try {
    await connectDB();
    console.log("Database connected");
    try {
      const name = decodeURIComponent(new URL(process.env.MONGO_URI).username);
      console.log("Configured database user fingerprint:",
        name ? createHash("sha256").update(name).digest("hex").slice(0, 12) : "empty");
    } catch {
      console.log("Configured database user fingerprint unavailable");
    }
    // Diagnostic fingerprint only. Never log the connection string or password.
    try {
      const status = await mongoose.connection.db.admin().command({ connectionStatus: 1 });
      const user = status.authInfo?.authenticatedUsers?.[0]?.user;
      const fingerprint = user && createHash("sha256").update(user).digest("hex").slice(0, 12);
      const canWrite = status.authInfo?.authenticatedUserRoles?.some(
        role => role.role === "readWrite" && role.db === "CampusLostFoundDB"
      );
      console.log("Database user fingerprint:", fingerprint || "unavailable", "app readWrite:", Boolean(canWrite));
    } catch {
      console.log("Database role diagnostic unavailable");
    }
  } catch (error) {
    console.error(describeConnectionError(error));
    setTimeout(connectWithRetry, 10000);
  }
}

app.listen(port, () => console.log("Server on " + port));
if (process.env.MONGO_URI) connectWithRetry();
else console.error("MONGO_URI is not configured. API requests will return 503.");
