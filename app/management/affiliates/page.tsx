"use client";

import { AppLayout } from "@/components/layout/app-layout";

export default function AffiliatesManagementPage() {
  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Manage Affiliates
          </h2>
          <p className="text-muted-foreground">
            Manage affiliate organizations and relationships
          </p>
        </div>
        <div className="border border-border rounded-lg p-8 text-center">
          <p className="text-muted-foreground">
            Affiliate management interface coming soon...
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
