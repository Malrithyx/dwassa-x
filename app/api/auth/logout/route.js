import { clearSessionCookie } from "@/lib/auth/session";
import { apiSuccess } from "@/lib/http";

export const runtime = "nodejs";

export async function POST() {
  const response = apiSuccess({
    message: "Logged out successfully."
  });

  return clearSessionCookie(response);
}
