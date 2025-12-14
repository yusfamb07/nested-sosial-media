"use client";

import { AppLayout } from "@/components/layout/app-layout";

export default function ContentsManagementPage() {
  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Manage Contents
          </h2>
          <p className="text-muted-foreground">
            Global content management across all categories
          </p>
        </div>
        <div className="border border-border rounded-lg p-8 text-center">
          <p className="text-muted-foreground">
            Content management interface coming soon...
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
