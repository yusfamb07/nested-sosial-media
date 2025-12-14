"use client";

import { use } from "react";
import { AnalyticsPage } from "@/components/pages/analytics-page";

export default function Page({
  params,
}: {
  params: Promise<{ category_id: string }>;
}) {
  const { category_id } = use(params);

  return <AnalyticsPage />;
}
