"use client";

import { use } from "react";

export default function AffiliatePage({
  params,
}: {
  params: Promise<{ category_id: string }>;
}) {
  const { category_id } = use(params);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Affiliates
        </h2>
        <p className="text-muted-foreground">
          Affiliate organization details for {category_id.replace(/-/g, " ")}
        </p>
      </div>
      <div className="border border-border rounded-lg p-8 text-center">
        <p className="text-muted-foreground">
          Affiliate management interface coming soon...
        </p>
      </div>
    </div>
  );
}
