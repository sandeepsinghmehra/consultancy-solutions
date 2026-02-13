import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Client Demo Portal",
  description: "Locked interactive preview for signed consultancy clients.",
};

export default function DemoLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
