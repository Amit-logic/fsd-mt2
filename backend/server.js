import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const port = process.env.PORT || 5000;

async function connectWithRetry() {
  try {
    await connectDB();
    console.log("Database connected");
  } catch {
    console.error("Database connection failed. Check MONGO_URI and network access.");
    setTimeout(connectWithRetry, 10000);
  }
}

app.listen(port, () => console.log("Server on " + port));
if (process.env.MONGO_URI) connectWithRetry();
else console.error("MONGO_URI is not configured. API requests will return 503.");
