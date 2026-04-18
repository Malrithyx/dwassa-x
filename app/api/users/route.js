import { requireApiSession } from "@/lib/auth/guards";
import { listUsers } from "@/lib/data/users-repository";
import { apiSuccess } from "@/lib/http";

export const runtime = "nodejs";

export async function GET() {
  const { response } = await requireApiSession();

  if (response) {
    return response;
  }

  const users = await listUsers();

  return apiSuccess({
    count: users.length,
    users
  });
}
