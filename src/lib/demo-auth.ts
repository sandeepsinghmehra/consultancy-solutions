import { createHmac, timingSafeEqual } from "node:crypto";

const FALLBACK_DEMO_TOKEN = "DEMO-ACCESS-2026";
const FALLBACK_DEMO_SECRET = "dev-demo-auth-secret-change-this";
const DEFAULT_SESSION_MAX_AGE = 60 * 60 * 8;

export const DEMO_AUTH_COOKIE = "demo_portal_session";

type DemoSessionPayload = {
  clientName: string;
  exp: number;
};

function getDemoAuthSecret(): string {
  return process.env.DEMO_AUTH_SECRET || FALLBACK_DEMO_SECRET;
}

function getExpectedDemoAccessToken(): string {
  return process.env.DEMO_ACCESS_TOKEN || FALLBACK_DEMO_TOKEN;
}

function base64UrlEncode(value: string): string {
  return Buffer.from(value, "utf8").toString("base64url");
}

function base64UrlDecode(value: string): string {
  return Buffer.from(value, "base64url").toString("utf8");
}

function signValue(value: string): string {
  return createHmac("sha256", getDemoAuthSecret()).update(value).digest("base64url");
}

function secureCompare(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  if (left.length !== right.length) {
    return false;
  }

  return timingSafeEqual(left, right);
}

function normalizeClientName(value: string | null | undefined): string {
  const trimmed = value?.trim() ?? "";

  if (trimmed.length === 0) {
    return "Enterprise Pilot Client";
  }

  return trimmed.slice(0, 72);
}

export function sanitizeDemoPath(path: string | null | undefined): string {
  if (!path || !path.startsWith("/demo")) {
    return "/demo";
  }

  return path;
}

export function isDemoAccessTokenValid(token: string): boolean {
  const input = token.trim();
  const expected = getExpectedDemoAccessToken();

  return secureCompare(input, expected);
}

export function createSignedDemoSession(
  clientName: string,
  maxAgeSeconds: number = DEFAULT_SESSION_MAX_AGE
): string {
  const payload: DemoSessionPayload = {
    clientName: normalizeClientName(clientName),
    exp: Math.floor(Date.now() / 1000) + maxAgeSeconds,
  };

  const payloadEncoded = base64UrlEncode(JSON.stringify(payload));
  const signature = signValue(payloadEncoded);

  return `${payloadEncoded}.${signature}`;
}

export function verifySignedDemoSession(token: string | null | undefined): DemoSessionPayload | null {
  if (!token) {
    return null;
  }

  const [payloadEncoded, signature] = token.split(".");
  if (!payloadEncoded || !signature) {
    return null;
  }

  const expectedSignature = signValue(payloadEncoded);
  if (!secureCompare(signature, expectedSignature)) {
    return null;
  }

  try {
    const parsedPayload = JSON.parse(base64UrlDecode(payloadEncoded)) as DemoSessionPayload;

    if (!parsedPayload?.clientName || typeof parsedPayload.exp !== "number") {
      return null;
    }

    if (parsedPayload.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }

    return {
      clientName: normalizeClientName(parsedPayload.clientName),
      exp: parsedPayload.exp,
    };
  } catch {
    return null;
  }
}

export function getDemoAuthCookieOptions(maxAgeSeconds: number = DEFAULT_SESSION_MAX_AGE) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export function clearDemoAuthCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  };
}

export function getSessionClientName(token: string | null | undefined): string | null {
  const payload = verifySignedDemoSession(token);
  return payload?.clientName ?? null;
}
