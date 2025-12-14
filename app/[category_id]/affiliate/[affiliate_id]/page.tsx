"use client";

import { useParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AffiliateProfilesTab } from "@/components/tabs/affiliate-profiles-tab";
import { NetworkMapTab } from "@/components/tabs/network-map-tab";
import { ContentTab } from "@/components/tabs/content-tab";
import { AffiliateStatsSidebar } from "@/components/affiliate/affiliate-stats-sidebar";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AffiliateDetailPage() {
  const params = useParams();
  const categoryId = params.category_id as string;
  const affiliateId = params.affiliate_id as string;

  // Mock affiliate data based on ID (In a real app, fetch this)
  const affiliateName = "Social Justice Warriors (SJW)";
  const affiliateDescription = "Cluster for Social Justice Warriors";

  // Mock profile object to satisfy props of reused components
  // This represents the "Affiliate" as a profile-like entity for the tabs
  const mockAffiliateProfile = {
    id: affiliateId,
    name: affiliateName,
    platform: "Affiliate",
    username: affiliateId,
    caseId: categoryId,
    subcaseId: "affiliate",
  };

  return (
    <div className="flex h-full overflow-hidden bg-background">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="border-b border-border bg-card p-6 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {affiliateName}
            </h1>
            <p className="text-muted-foreground">{affiliateDescription}</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Header Actions if any */}
          </div>
        </header>

        {/* Scrollable Content */}
        <Tabs
          defaultValue="profiles"
          className="flex-1 flex flex-col overflow-hidden"
        >
          <div className="px-6 pt-6 shrink-0">
            <div className="flex items-center justify-between mb-6">
              <TabsList className="bg-muted/50 p-1">
                <TabsTrigger
                  value="profiles"
                  className="data-[state=active]:bg-background data-[state=active]:text-foreground"
                >
                  Profiles
                </TabsTrigger>
                <TabsTrigger
                  value="network"
                  className="data-[state=active]:bg-background data-[state=active]:text-foreground"
                >
                  Network
                </TabsTrigger>
                <TabsTrigger
                  value="contents"
                  className="data-[state=active]:bg-background data-[state=active]:text-foreground"
                >
                  Contents
                </TabsTrigger>
              </TabsList>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="h-8 gap-2">
                  <ArrowUpDown className="h-3.5 w-3.5" /># of Content
                </Button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <TabsContent value="profiles" className="m-0 p-6 pt-0">
              <AffiliateProfilesTab
                affiliateId={affiliateId}
                categoryId={categoryId}
              />
            </TabsContent>

            <TabsContent value="network" className="m-0">
              <NetworkMapTab profile={mockAffiliateProfile} />
            </TabsContent>

            <TabsContent value="contents" className="m-0">
              <ContentTab profile={mockAffiliateProfile} />
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Right Sidebar - Statistics */}
      <div className="w-[400px] border-l border-border bg-card overflow-y-auto p-6 shrink-0">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Statistics</h2>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" className="h-7 text-xs">
              All Content
            </Button>
            <Button variant="ghost" size="sm" className="h-7 text-xs">
              High Impact
            </Button>
          </div>
        </div>
        <AffiliateStatsSidebar />
      </div>
    </div>
  );
}
