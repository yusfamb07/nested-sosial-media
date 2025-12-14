"use client";

import { AppLayout } from "@/components/layout/app-layout";

export default function CategoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
