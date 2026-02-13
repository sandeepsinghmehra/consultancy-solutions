import { randomInt } from "node:crypto";
import { sanitizeDemoPath } from "@/lib/demo-auth";

const OTP_TTL_SECONDS = 60 * 10;
const MAX_OTP_ATTEMPTS = 5;

type OtpRecord = {
  email: string;
  code: string;
  clientName: string;
  nextPath: string;
  exp: number;
  attempts: number;
};

const otpStore = new Map<string, OtpRecord>();

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function cleanupExpiredRecords(nowUnix: number): void {
  otpStore.forEach((record, key) => {
    if (record.exp <= nowUnix) {
      otpStore.delete(key);
    }
  });
}

function maskEmail(email: string): string {
  const [local = "", domain = ""] = email.split("@");

  if (!local || !domain) {
    return "hidden@email";
  }

  if (local.length < 3) {
    return `${local[0] ?? "*"}***@${domain}`;
  }

  return `${local.slice(0, 2)}***${local.slice(-1)}@${domain}`;
}

function generateOtpCode(): string {
  return String(randomInt(100000, 1000000));
}

export function issueDemoOtpChallenge(payload: {
  email: string;
  clientName: string;
  nextPath: string;
}) {
  const email = normalizeEmail(payload.email);
  const nowUnix = Math.floor(Date.now() / 1000);

  cleanupExpiredRecords(nowUnix);

  const record: OtpRecord = {
    email,
    code: generateOtpCode(),
    clientName: payload.clientName,
    nextPath: sanitizeDemoPath(payload.nextPath),
    exp: nowUnix + OTP_TTL_SECONDS,
    attempts: 0,
  };

  otpStore.set(email, record);

  return {
    maskedEmail: maskEmail(email),
    expiresInSeconds: OTP_TTL_SECONDS,
    code: record.code,
  };
}

export function consumeDemoOtpChallenge(payload: { email: string; otp: string }) {
  const email = normalizeEmail(payload.email);
  const record = otpStore.get(email);
  const nowUnix = Math.floor(Date.now() / 1000);

  if (!record) {
    return null;
  }

  if (record.exp <= nowUnix) {
    otpStore.delete(email);
    return null;
  }

  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    otpStore.delete(email);
    return null;
  }

  record.attempts += 1;

  if (record.code !== payload.otp.trim()) {
    otpStore.set(email, record);
    return null;
  }

  otpStore.delete(email);

  return {
    clientName: record.clientName,
    nextPath: record.nextPath,
  };
}
