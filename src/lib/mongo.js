import "server-only";
import { MongoClient } from "mongodb";

const SERVER_SELECTION_TIMEOUT_MS = 5000;
// Every Vercel instance has its own pool, and they share the connection limit of Atlas.
const MAX_POOL_SIZE = 10;
const RETRY_DELAY_MS = 500;
const PING_TIMEOUT_MS = 2000;

function createClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing environment variable: MONGODB_URI");
  return new MongoClient(uri, {
    serverSelectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS,
    maxPoolSize: MAX_POOL_SIZE,
  });
}

/** One client per process. Await `connectMongo()` before using it. */
export const mongoClient = globalThis.caterproMongoClient ?? createClient();

// Hot reload runs this file again, so development keeps the first client.
if (process.env.NODE_ENV !== "production") globalThis.caterproMongoClient = mongoClient;

/** Safe to log and to throw: the driver's own error also lists every database host. */
export class DatabaseUnavailableError extends Error {
  constructor() {
    super("The database cannot be reached.");
    this.name = "DatabaseUnavailableError";
  }
}

async function tryConnect() {
  try {
    await mongoClient.connect();
    return true;
  } catch (error) {
    console.error(`Database connection failed: ${error.name}: ${error.message}`);
    return false;
  }
}

async function connectWithRetry() {
  if (await tryConnect()) return;
  await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
  if (!(await tryConnect())) throw new DatabaseUnavailableError();
}

let connecting = null;

/**
 * After a failed first connection the driver keeps a closed topology, and every later query fails.
 * Only `connect()` opens a new one. It returns at once when the client is already connected.
 * Requests that arrive together share one promise. It is cleared at the end, so the next request
 * can try again after a failure.
 */
export function connectMongo() {
  connecting ??= connectWithRetry().finally(() => {
    connecting = null;
  });
  return connecting;
}

/** Tells a database that went away after the connection from any other server error. */
export async function isMongoReachable() {
  try {
    await mongoClient.db().admin().ping({ timeoutMS: PING_TIMEOUT_MS });
    return true;
  } catch {
    return false;
  }
}
