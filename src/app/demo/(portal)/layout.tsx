import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DemoPortalShell } from "@/components/demo/demo-portal-shell";
import { DEMO_AUTH_COOKIE, verifySignedDemoSession } from "@/lib/demo-auth";

export default async function DemoPortalLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(DEMO_AUTH_COOKIE)?.value ?? null;
  const session = verifySignedDemoSession(sessionToken);

  if (!session) {
    redirect("/demo/access?next=/demo");
  }

  return (
    <DemoPortalShell clientName={session.clientName}>{children}</DemoPortalShell>
  );
}
