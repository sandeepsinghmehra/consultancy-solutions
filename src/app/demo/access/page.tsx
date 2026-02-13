import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DemoAccessPageClient } from "@/components/demo/demo-access-page-client";
import { DEMO_AUTH_COOKIE, sanitizeDemoPath, verifySignedDemoSession } from "@/lib/demo-auth";

type DemoAccessPageProps = {
  searchParams: {
    next?: string | string[];
    token?: string | string[];
    clientName?: string | string[];
  };
};

function getSingleValue(value: string | string[] | undefined): string | null {
  if (typeof value === "string") {
    return value;
  }

  return null;
}

export default async function DemoAccessPage({ searchParams }: DemoAccessPageProps) {
  const nextParam = sanitizeDemoPath(getSingleValue(searchParams.next));
  const tokenParam = getSingleValue(searchParams.token);
  const clientNameParam = getSingleValue(searchParams.clientName);
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(DEMO_AUTH_COOKIE)?.value ?? null;
  const session = verifySignedDemoSession(sessionToken);

  if (session) {
    redirect(nextParam);
  }

  if (tokenParam) {
    const tokenClaimUrl = `/api/demo/token?token=${encodeURIComponent(tokenParam)}&next=${encodeURIComponent(nextParam)}${
      clientNameParam ? `&clientName=${encodeURIComponent(clientNameParam)}` : ""
    }`;
    redirect(tokenClaimUrl);
  }

  return <DemoAccessPageClient initialNext={nextParam} />;
}
