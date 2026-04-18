import { NextResponse } from "next/server";

export function apiSuccess(payload, init = {}) {
  return NextResponse.json(
    {
      success: true,
      ...payload
    },
    init
  );
}

export function apiError(message, status = 500, errors) {
  return NextResponse.json(
    {
      success: false,
      message,
      ...(errors ? { errors } : {})
    },
    {
      status
    }
  );
}

export async function parseJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
