"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, MailCheck, ShieldCheck, Smartphone, TimerReset } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { demoAccess } from "@/content/demo-data";

type DemoAccessPageClientProps = {
  initialNext: string | null;
};

function getSafeNext(rawNext: string | null): string {
  if (!rawNext || !rawNext.startsWith("/demo")) {
    return "/demo";
  }

  return rawNext;
}

export function DemoAccessPageClient({ initialNext }: DemoAccessPageClientProps) {
  const router = useRouter();
  const nextPath = useMemo(() => getSafeNext(initialNext), [initialNext]);

  const [token, setToken] = useState("");
  const [clientName, setClientName] = useState<string>(demoAccess.defaultClientName);
  const [otpEmail, setOtpEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [error, setError] = useState("");
  const [magicMessage, setMagicMessage] = useState("");
  const [otpMessage, setOtpMessage] = useState("");
  const [otpPreviewCode, setOtpPreviewCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleTokenSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    setMagicMessage("");
    setOtpMessage("");

    const response = await fetch("/api/demo/auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token,
        clientName,
        nextPath,
      }),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(payload?.error || "Unable to validate token.");
      setIsSubmitting(false);
      return;
    }

    const payload = (await response.json().catch(() => null)) as { redirectTo?: string } | null;
    router.push(payload?.redirectTo || nextPath);
    router.refresh();
    setIsSubmitting(false);
  }

  async function handleMagicLink() {
    setIsSubmitting(true);
    setError("");
    setOtpMessage("");

    const response = await fetch("/api/demo/magic-link", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        clientName,
        nextPath,
      }),
    });

    if (!response.ok) {
      setError("Unable to generate magic link.");
      setIsSubmitting(false);
      return;
    }

    const payload = (await response.json().catch(() => null)) as { magicLink?: string } | null;
    const link = payload?.magicLink || "/demo/access";

    setMagicMessage(`Magic link generated: ${link}`);
    router.push(link);
    setIsSubmitting(false);
  }

  async function handleOtpSend() {
    setIsSubmitting(true);
    setError("");
    setOtpMessage("");
    setMagicMessage("");
    setOtpPreviewCode("");

    const response = await fetch("/api/demo/otp/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: otpEmail,
        clientName,
        nextPath,
      }),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(payload?.error || "Unable to send OTP.");
      setIsSubmitting(false);
      return;
    }

    const payload = (await response.json().catch(() => null)) as {
      maskedEmail?: string;
      expiresInSeconds?: number;
      otpPreviewCode?: string;
    } | null;
    const minutes = Math.max(1, Math.round((payload?.expiresInSeconds || 600) / 60));

    setOtpMessage(`OTP sent to ${payload?.maskedEmail || "your email"} and expires in ${minutes} minutes.`);
    setOtpPreviewCode(payload?.otpPreviewCode || "");
    setIsSubmitting(false);
  }

  async function handleOtpVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const response = await fetch("/api/demo/otp/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: otpEmail,
        otp: otpCode,
        nextPath,
      }),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(payload?.error || "Unable to verify OTP.");
      setIsSubmitting(false);
      return;
    }

    const payload = (await response.json().catch(() => null)) as { redirectTo?: string } | null;
    router.push(payload?.redirectTo || nextPath);
    router.refresh();
    setIsSubmitting(false);
  }

  return (
    <section className="mx-auto flex min-h-[78vh] w-full max-w-4xl items-center justify-center px-2 sm:px-0">
      <Card className="w-full panel-soft-strong shadow-[0_30px_80px_rgba(6,14,38,0.35)]">
        <CardHeader className="space-y-4">
          <p className="section-kicker">Locked Client Demo</p>
          <CardTitle className="text-3xl">Secure Product Preview Access</CardTitle>
          <CardDescription>
            Signed clients can enter with token, magic link, or OTP verification. Sessions are read-only and auto-expire.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="panel-soft rounded-2xl p-4">
            <div className="mb-4 space-y-2">
              <label htmlFor="clientName" className="text-xs uppercase tracking-[0.2em] text-muted">
                Client Name
              </label>
              <Input
                id="clientName"
                value={clientName}
                onChange={(event) => setClientName(event.target.value)}
                placeholder="Your company name"
              />
            </div>

            <Tabs defaultValue="token">
              <TabsList className="w-full">
                <TabsTrigger value="token" className="flex-1">
                  Demo Token
                </TabsTrigger>
                <TabsTrigger value="magic" className="flex-1">
                  Magic Link
                </TabsTrigger>
                <TabsTrigger value="otp" className="flex-1">
                  OTP Email
                </TabsTrigger>
              </TabsList>

              <TabsContent value="token" className="mt-4">
                <form onSubmit={handleTokenSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="demoToken" className="text-xs uppercase tracking-[0.2em] text-muted">
                      Demo Token
                    </label>
                    <Input
                      id="demoToken"
                      value={token}
                      onChange={(event) => setToken(event.target.value)}
                      placeholder="Enter signed-demo token"
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    <KeyRound className="h-4 w-4" />
                    Unlock Demo Workspace
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="magic" className="mt-4 space-y-3">
                <p className="text-sm text-muted">
                  Generates a short-lived signed URL and redirects instantly to the locked demo environment.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={handleMagicLink}
                  disabled={isSubmitting}
                >
                  <MailCheck className="h-4 w-4" />
                  Send Magic Link
                </Button>
                {magicMessage ? <p className="panel-accent rounded-lg px-3 py-2 text-xs accent-text-strong">{magicMessage}</p> : null}
              </TabsContent>

              <TabsContent value="otp" className="mt-4 space-y-3">
                <div className="space-y-2">
                  <label htmlFor="otpEmail" className="text-xs uppercase tracking-[0.2em] text-muted">
                    Business Email
                  </label>
                  <Input
                    id="otpEmail"
                    type="email"
                    value={otpEmail}
                    onChange={(event) => setOtpEmail(event.target.value)}
                    placeholder="name@company.com"
                  />
                </div>
                <Button type="button" variant="outline" className="w-full" onClick={handleOtpSend} disabled={isSubmitting}>
                  <Smartphone className="h-4 w-4" />
                  Send OTP Code
                </Button>
                {otpMessage ? <p className="panel-accent rounded-lg px-3 py-2 text-xs accent-text-strong">{otpMessage}</p> : null}
                {otpPreviewCode ? (
                  <p className="rounded-lg border border-amber-300/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-100">
                    Dev preview OTP: {otpPreviewCode}
                  </p>
                ) : null}
                <form onSubmit={handleOtpVerify} className="space-y-3">
                  <div className="space-y-2">
                    <label htmlFor="otpCode" className="text-xs uppercase tracking-[0.2em] text-muted">
                      OTP Code
                    </label>
                    <Input
                      id="otpCode"
                      inputMode="numeric"
                      value={otpCode}
                      onChange={(event) => setOtpCode(event.target.value)}
                      placeholder="Enter 6-digit code"
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    <TimerReset className="h-4 w-4" />
                    Verify & Continue
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}
          </div>

          <div className="panel-soft space-y-4 rounded-2xl p-4">
            <p className="text-sm font-semibold text-primary">Security Scope</p>
            <div className="panel-accent rounded-lg p-3 text-sm text-muted">
              <p className="inline-flex items-center gap-2 font-medium text-primary">
                <ShieldCheck className="h-4 w-4 accent-text" />
                Read-only contract mode is enabled.
              </p>
              <p className="mt-1">No write operations, deletion actions, or external integrations are executed in demo mode.</p>
            </div>
            <ul className="space-y-2 text-sm text-muted">
              <li className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Signed session cookie with expiry enforcement</li>
              <li className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Middleware route gate for protected demo routes</li>
              <li className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Token URL, magic link, and OTP access options</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
