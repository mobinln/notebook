// middleware.ts
import { NextResponse, NextRequest } from "next/server";
import { isRateLimited } from "./lib/rate-limiter";

export async function proxy(req: NextRequest) {
  // Pull IP from Vercel‑forwarded header or fallback
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    const res = new NextResponse(
      JSON.stringify({ error: "Too many requests" }),
      {
        status: 429,
        headers: { "Content-Type": "application/json", "Retry-After": "60" },
      }
    );
    return res;
  }

  // Let the request continue
  return NextResponse.next();
}

// Apply to all routes (you can narrow it with matcher)
export const config = { matcher: "/api/:path*" };
