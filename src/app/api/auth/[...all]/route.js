import { getAuth } from "@/lib/auth";
import { DatabaseUnavailableError, isMongoReachable } from "@/lib/mongo";

const SERVER_ERROR = 500;

function createUnavailableResponse() {
  return Response.json(
    { code: "SERVICE_UNAVAILABLE", message: "The service is not available right now. Please try again." },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );
}

async function handleAuth(request) {
  try {
    const auth = await getAuth();
    const response = await auth.handler(request);
    // BetterAuth answers 500 for every unknown error, also when the database is down.
    if (response.status !== SERVER_ERROR || (await isMongoReachable())) return response;
  } catch (error) {
    if (!(error instanceof DatabaseUnavailableError) && (await isMongoReachable())) throw error;
  }
  return createUnavailableResponse();
}

export { handleAuth as GET, handleAuth as POST };
