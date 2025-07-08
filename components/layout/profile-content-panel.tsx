"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { ContentTab } from "../tabs/content-tab";
import { AnalyticsTab } from "../tabs/analytics-tab";
import { NetworkMapTab } from "../tabs/network-map-tab";
import { PhotoGalleryTab } from "../tabs/photo-gallery-tab";
import { ProfileTab } from "../tabs/profile-tab";
import { SummaryTab } from "../tabs/summary-tab";
import { BarChart3, Camera, FileText, Network, User } from "lucide-react";

interface SelectedProfile {
  id: string;
  name: string;
  platform: string;
  username: string;
  caseId: string;
  subcaseId: string;
}

interface ProfileContentPanelProps {
  profile: SelectedProfile;
  onClose: () => void;
}

export function ProfileContentPanel({
  profile,
  onClose,
}: ProfileContentPanelProps) {
  const [activeTab, setActiveTab] = useState("content");

  const tabs = [
    { id: "content", label: "Content", icon: FileText },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "network", label: "Network Map", icon: Network },
    { id: "photos", label: "Photo Gallery", icon: Camera },
    { id: "profile", label: "Social Media", icon: User },
    { id: "summary", label: "Summary", icon: User },
  ];

  return (
    <div className="flex-1 flex flex-col bg-background">
      <div className="border-b border-border bg-card">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-1">
                {profile.name}
              </h2>
              <p className="text-muted-foreground">
                {profile.platform} • {profile.username}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="px-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <Button
                  key={tab.id}
                  variant="ghost"
                  className={`px-0 py-3 border-b-2 rounded-none flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-500"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </Button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === "content" && <ContentTab profile={profile} />}
        {activeTab === "analytics" && <AnalyticsTab profile={profile} />}
        {activeTab === "network" && <NetworkMapTab profile={profile} />}
        {activeTab === "photos" && <PhotoGalleryTab profile={profile} />}
        {activeTab === "profile" && <ProfileTab profile={profile} />}
        {activeTab === "summary" && <SummaryTab profile={profile} />}
      </div>
    </div>
  );
}
