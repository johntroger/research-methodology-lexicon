import { NextRequest, NextResponse } from "next/server";

interface RateBucket {
  count: number;
  resetAt: number;
}

const RATE_STORE = new Map<string, RateBucket>();
const MAX_BUCKETS = 5000;

function cleanupExpiredBuckets(now: number) {
  if (RATE_STORE.size < MAX_BUCKETS) return;
  for (const [key, bucket] of RATE_STORE.entries()) {
    if (bucket.resetAt <= now) {
      RATE_STORE.delete(key);
    }
  }
  // If still above cap, evict oldest entries
  while (RATE_STORE.size >= MAX_BUCKETS) {
    const oldestKey = RATE_STORE.keys().next().value;
    if (!oldestKey) break;
    RATE_STORE.delete(oldestKey);
  }
}

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export interface RateLimitOptions {
  namespace: string;
  limit: number;
  windowMs: number;
}

export function checkRateLimit(
  request: NextRequest,
  options: RateLimitOptions
): NextResponse | null {
  const now = Date.now();
  cleanupExpiredBuckets(now);

  const ip = getClientIp(request);
  const key = `${options.namespace}:${ip}`;
  const existing = RATE_STORE.get(key);

  if (!existing || existing.resetAt <= now) {
    RATE_STORE.set(key, { count: 1, resetAt: now + options.windowMs });
    return null;
  }

  existing.count += 1;
  if (existing.count > options.limit) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return NextResponse.json(
      {
        success: false,
        error: "Too many requests. Please slow down and try again shortly.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfterSec),
          "X-RateLimit-Limit": String(options.limit),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  return null;
}

const DEFAULT_ADMIN_EMAILS = ["tranthanhtung37@gmail.com"];

function getAdminEmails(): string[] {
  const envEmails = (process.env.ADMIN_EMAILS || process.env.NEXT_PUBLIC_ADMIN_EMAILS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return Array.from(new Set([...DEFAULT_ADMIN_EMAILS, ...envEmails]));
}

export interface VerifiedAdminResult {
  ok: boolean;
  email?: string;
  uid?: string;
  status?: number;
  error?: string;
}

/**
 * Verifies a Firebase ID Token against Google Identity Toolkit server-side
 * and ensures the verified email is in the server-side admin allowlist.
 */
export async function verifyFirebaseAdminRequest(
  request: NextRequest
): Promise<VerifiedAdminResult> {
  const authHeader = request.headers.get("authorization") || "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const idToken = match?.[1]?.trim();

  if (!idToken) {
    return { ok: false, status: 401, error: "Authentication required." };
  }

  const firebaseApiKey =
    process.env.FIREBASE_WEB_API_KEY || process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!firebaseApiKey) {
    return {
      ok: false,
      status: 503,
      error: "Server authentication provider is not configured.",
    };
  }

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseApiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!res.ok) {
      return { ok: false, status: 401, error: "Invalid or expired authentication token." };
    }

    const data = await res.json();
    const user = Array.isArray(data?.users) ? data.users[0] : null;
    const email = typeof user?.email === "string" ? user.email.toLowerCase() : "";
    const emailVerified = Boolean(user?.emailVerified);
    const uid = typeof user?.localId === "string" ? user.localId : undefined;

    if (!email || !emailVerified) {
      return { ok: false, status: 403, error: "Verified email account is required." };
    }

    const adminEmails = getAdminEmails();
    if (!adminEmails.includes(email)) {
      return { ok: false, status: 403, error: "Administrator privileges required." };
    }

    return { ok: true, email, uid };
  } catch (err) {
    console.error("[api-security] Firebase token verification failed:", err);
    return { ok: false, status: 503, error: "Unable to verify authentication token." };
  }
}

/**
 * Ensures an external URL uses http: or https: to prevent javascript: XSS.
 */
export function sanitizeHttpUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}
