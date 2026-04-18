import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE_MAX_AGE, AUTH_COOKIE_NAME } from "@/lib/auth/config";
import { signJwtToken, verifyJwtToken } from "@/lib/auth/jwt";
import { getPublicUserById } from "@/lib/data/users-repository";

function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: AUTH_COOKIE_MAX_AGE
  };
}

export async function issueSessionToken(user) {
  return signJwtToken(user);
}

export function attachSessionCookie(response, token) {
  response.cookies.set(AUTH_COOKIE_NAME, token, getCookieOptions());
  return response;
}

export function clearSessionCookie(response) {
  response.cookies.set(AUTH_COOKIE_NAME, "", {
    ...getCookieOptions(),
    maxAge: 0
  });
  return response;
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const decoded = await verifyJwtToken(token);

  if (!decoded?.userId) {
    return null;
  }

  const user = await getPublicUserById(decoded.userId);

  if (!user) {
    return null;
  }

  return {
    ...decoded,
    user
  };
}

export async function requireSession() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return session;
}
