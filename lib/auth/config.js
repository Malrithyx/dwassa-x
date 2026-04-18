export const AUTH_COOKIE_NAME = "dwassax_session";
export const AUTH_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
export const JWT_AUDIENCE = "dwassax-app-users";
export const JWT_ISSUER = "dwassax-app";
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
