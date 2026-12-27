import "server-only";
import { MongoClient } from "mongodb";

const SERVER_SELECTION_TIMEOUT_MS = 5000;

function createClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing environment variable: MONGODB_URI");
  return new MongoClient(uri, { serverSelectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS });
}

/** One client per process. It connects on first use. */
export const mongoClient = globalThis.caterproMongoClient ?? createClient();

// Hot reload runs this file again, so development keeps the first client.
if (process.env.NODE_ENV !== "production") globalThis.caterproMongoClient = mongoClient;
