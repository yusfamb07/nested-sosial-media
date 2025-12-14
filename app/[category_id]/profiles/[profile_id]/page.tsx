"use client";

import { use, useState } from "react";

import { Button } from "@/components/ui/button";
import { SummaryTab } from "@/components/tabs/summary-tab";
import { PhotoGalleryTab } from "@/components/tabs/photo-gallery-tab";
import { OverviewTab } from "@/components/tabs/overview-tab";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  BarChart3,
  Camera,
  LayoutDashboard,
  Sparkles,
  ArrowLeft,
  Twitter,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Video,
  User,
} from "lucide-react";
import Link from "next/link";

interface SelectedProfile {
  id: string;
  name: string;
  platform: string;
  username: string;
  caseId: string;
  subcaseId: string;
  photo?: string;
}

const getPlatformConfig = (platform: string) => {
  const p = platform.toLowerCase();
  if (p.includes("twitter")) {
    return {
      icon: Twitter,
      color: "text-sky-500",
      bg: "bg-sky-500/10",
      border: "border-sky-500/20",
    };
  }
  if (p.includes("instagram")) {
    return {
      icon: Instagram,
      color: "text-pink-600",
      bg: "bg-pink-600/10",
      border: "border-pink-600/20",
    };
  }
  if (p.includes("facebook")) {
    return {
      icon: Facebook,
      color: "text-blue-600",
      bg: "bg-blue-600/10",
      border: "border-blue-600/20",
    };
  }
  if (p.includes("linkedin")) {
    return {
      icon: Linkedin,
      color: "text-blue-700",
      bg: "bg-blue-700/10",
      border: "border-blue-700/20",
    };
  }
  if (p.includes("youtube")) {
    return {
      icon: Youtube,
      color: "text-red-600",
      bg: "bg-red-600/10",
      border: "border-red-600/20",
    };
  }
  if (p.includes("tiktok")) {
    return {
      icon: Video,
      color: "text-black dark:text-white",
      bg: "bg-black/5 dark:bg-white/10",
      border: "border-black/10 dark:border-white/20",
    };
  }
  return {
    icon: User,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  };
};

export default function ProfileDetailPage({
  params,
}: {
  params: Promise<{ category_id: string; profile_id: string }>;
}) {
  const { category_id, profile_id } = use(params);
  const [activeTab, setActiveTab] = useState("overview");

  // Mock profile data (replace with actual API call)
  const profile: SelectedProfile = {
    id: profile_id,
    name: "John Doe",
    platform: "Instagram",
    username: "@johndoe",
    caseId: category_id,
    subcaseId: "subcase-1",
    photo: "/placeholder.svg",
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "summary", label: "Summary", icon: Sparkles },
    { id: "photos", label: "Photo Gallery", icon: Camera },
  ];

  const platformConfig = getPlatformConfig(profile.platform);
  const PlatformIcon = platformConfig.icon;

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href={`/${category_id}/profiles`}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>

              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-border">
                  <AvatarImage src={profile.photo} />
                  <AvatarFallback>
                    {profile.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <h2 className="text-xl font-bold text-foreground mb-1">
                    {profile.name}
                  </h2>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium border ${platformConfig.bg} ${platformConfig.color} ${platformConfig.border}`}
                    >
                      <PlatformIcon className="h-3 w-3" />
                      {profile.platform}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      • {profile.username}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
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

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "overview" && <OverviewTab profile={profile} />}
        {activeTab === "summary" && <SummaryTab profile={profile} />}
        {activeTab === "photos" && <PhotoGalleryTab profile={profile} />}
      </div>
    </div>
  );
}
