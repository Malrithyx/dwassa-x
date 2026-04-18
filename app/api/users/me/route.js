import { requireApiSession } from "@/lib/auth/guards";
import { apiSuccess } from "@/lib/http";

export const runtime = "nodejs";

export async function GET() {
  const { response, session } = await requireApiSession();

  if (response) {
    return response;
  }

  return apiSuccess({
    user: session.user
  });
}
