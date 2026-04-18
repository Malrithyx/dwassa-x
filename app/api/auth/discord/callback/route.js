import { NextResponse } from "next/server";
import { AUTH_COOKIE_MAX_AGE, AUTH_COOKIE_NAME } from "@/lib/auth/config";
import { issueSessionToken } from "@/lib/auth/session";
import { findOrCreateUserFromDiscord } from "@/lib/data/users-repository";

export const runtime = "nodejs";

function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: AUTH_COOKIE_MAX_AGE
  };
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const baseUrl = new URL("/", request.url).origin;
  const redirectTo = state ? decodeURIComponent(state) : "/";

  if (!code) {
    console.error("[Discord Callback] No code provided.");
    return NextResponse.redirect(`${baseUrl}/login?error=No code from Discord`);
  }

  const clientId = process.env.DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  const redirectUri = process.env.DISCORD_REDIRECT_URI;

  try {
    console.log("[Discord Callback] Exchanging code for token...");
    const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri
      }),
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      }
    });

    const tokens = await tokenResponse.json();
    if (tokens.error) {
      console.error("[Discord Callback] Token error:", tokens.error, tokens.error_description);
      return NextResponse.redirect(`${baseUrl}/login?error=Token exchange failed: ${tokens.error}`);
    }

    if (!tokens.access_token) {
      console.error("[Discord Callback] No access token in response:", tokens);
      return NextResponse.redirect(`${baseUrl}/login?error=No access token from Discord`);
    }

    console.log("[Discord Callback] Fetching profile...");
    const userResponse = await fetch("https://discord.com/api/users/@me", {
      headers: {
        Authorization: `Bearer ${tokens.access_token}`
      }
    });

    if (!userResponse.ok) {
      const errorText = await userResponse.text();
      console.error("[Discord Callback] Profile error:", userResponse.status, errorText);
      return NextResponse.redirect(`${baseUrl}/login?error=Failed to fetch Discord profile`);
    }

    const discordUser = await userResponse.json();
    console.log("[Discord Callback] Discord ID:", discordUser.id);

    console.log("[Discord Callback] Finding/creating user...");
    const user = await findOrCreateUserFromDiscord({
      discordId: discordUser.id,
      email: discordUser.email,
      name: discordUser.global_name || discordUser.username
    });

    if (!user) {
      console.error("[Discord Callback] User repository returned null.");
      return NextResponse.redirect(`${baseUrl}/login?error=User account creation failed`);
    }

    console.log("[Discord Callback] Issuing JWT token...");
    const token = await issueSessionToken(user);
    
    console.log(`[Discord Callback] Success! Redirecting to ${redirectTo}...`);
    const response = NextResponse.redirect(`${baseUrl}${redirectTo}`);
    
    
    response.cookies.set(AUTH_COOKIE_NAME, token, getCookieOptions());
    
    return response;
  } catch (error) {
    console.error("[Discord Callback] Unexpected error:", error);
    const msg = encodeURIComponent(error.message || "Unknown crash");
    return NextResponse.redirect(`${baseUrl}/login?error=Discord Auth Crash: ${msg}`);
  }
}
