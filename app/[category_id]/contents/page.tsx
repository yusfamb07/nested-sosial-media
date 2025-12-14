"use client";

import { use } from "react";

import { ContentTab } from "@/components/tabs/content-tab";

export default function ContentsPage({
  params,
}: {
  params: Promise<{ category_id: string }>;
}) {
  const { category_id } = use(params);

  // Mock profile data for ContentTab (since it expects a profile prop)
  // In a real app, this might need adjustment to handle category-level content
  const mockProfile = {
    id: "category-view",
    name: "Category Content",
    platform: "All Platforms",
    username: category_id,
    caseId: category_id,
    subcaseId: "all",
  };

  return (
    <div className="p-6 space-y-6 h-full flex flex-col">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Contents
        </h2>
        <p className="text-muted-foreground">
          Content listing and management for {category_id.replace(/-/g, " ")}
        </p>
      </div>

      <div className="flex-1 bg-card rounded-lg border border-border overflow-hidden">
        <ContentTab profile={mockProfile} />
      </div>
    </div>
  );
}
