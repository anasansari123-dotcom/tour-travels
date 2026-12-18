import dns from "node:dns";
import { MongoClient, type Db } from "mongodb";

/**
 * One shared MongoDB connection per server instance (reused across hot reloads in dev
 * and across invocations of a warm serverless function on Vercel).
 */
const g = globalThis as unknown as { _rrMongo?: Promise<MongoClient> };

async function connect(uri: string): Promise<MongoClient> {
  const opts = { serverSelectionTimeoutMS: 8000, maxPoolSize: 10, ignoreUndefined: true };
  try {
    return await new MongoClient(uri, opts).connect();
  } catch (e) {
    // Some home routers refuse the SRV DNS lookup that mongodb+srv:// needs.
    // Retry once with public DNS resolvers.
    if (e instanceof Error && /querySrv|ECONNREFUSED|ENOTFOUND/.test(e.message) && uri.startsWith("mongodb+srv://")) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      return await new MongoClient(uri, opts).connect();
    }
    throw e;
  }
}

export function dbConfigured() {
  return !!process.env.MONGODB_URI;
}

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  if (!g._rrMongo) {
    g._rrMongo = connect(uri).catch((e) => {
      g._rrMongo = undefined; // allow a retry on the next request
      throw e;
    });
  }
  const client = await g._rrMongo;
  return client.db(process.env.MONGODB_DB || "roamrahi");
}
