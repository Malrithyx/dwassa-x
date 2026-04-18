import { getSession } from "@/lib/auth/session";
import { apiError } from "@/lib/http";

export async function requireApiSession() {
  const session = await getSession();

  if (!session) {
    return {
      session: null,
      response: apiError("Authentication required.", 401)
    };
  }

  return {
    session,
    response: null
  };
}
