import "server-only";
import { MongoClient } from "mongodb";

const SERVER_SELECTION_TIMEOUT_MS = 5000;
// Every Vercel instance has its own pool, and they share the connection limit of Atlas.
const MAX_POOL_SIZE = 10;

function createClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing environment variable: MONGODB_URI");
  return new MongoClient(uri, {
    serverSelectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS,
    maxPoolSize: MAX_POOL_SIZE,
  });
}

/** One client per process. It connects on first use. */
export const mongoClient = globalThis.caterproMongoClient ?? createClient();

// Hot reload runs this file again, so development keeps the first client.
if (process.env.NODE_ENV !== "production") globalThis.caterproMongoClient = mongoClient;
