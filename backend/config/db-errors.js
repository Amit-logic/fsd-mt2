// Keep connection details and credentials out of deployment logs.
export function describeConnectionError(error) {
  const message = String(error?.message || "");
  if (error?.name === "MongoParseError" || error?.name === "MongoInvalidArgumentError") {
    return "Invalid MONGO_URI. Check the connection string format and URL-encode the password.";
  }
  if (error?.code === 18 || /authentication failed|bad auth|auth failed/i.test(message)) {
    return "MongoDB authentication failed. Check the database username and password in MONGO_URI.";
  }
  if (/ENOTFOUND|querySrv|DNS/i.test(message)) {
    return "MongoDB DNS lookup failed. Check the Atlas cluster hostname in MONGO_URI.";
  }
  if (error?.name === "MongooseServerSelectionError" || /ETIMEDOUT|ECONNREFUSED|IP.*whitelist/i.test(message)) {
    return "MongoDB servers could not be reached. Check Atlas Network Access for the Render service's outbound IP ranges.";
  }
  return "MongoDB connection failed. Check MONGO_URI and Atlas network access.";
}
