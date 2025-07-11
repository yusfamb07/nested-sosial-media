"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "./sidebar";
import { AnalystSidebar } from "./analyst-sidebar";
import { useAuth } from "@/contexts/auth-context";
import { Header } from "./header";
import { ProfileContentPanel } from "./profile-content-panel";

interface AppLayoutProps {
  children: React.ReactNode;
}

interface SelectedProfile {
  id: string;
  name: string;
  platform: string;
  username: string;
  caseId: string;
  subcaseId: string;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedProfile, setSelectedProfile] =
    useState<SelectedProfile | null>(null);

  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  if (isLoading) {
    return (
      <div className="flex h-screen bg-background items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex h-screen bg-background">
      {user.role === "admin" ? (
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={toggleSidebar}
          onProfileSelect={setSelectedProfile}
          selectedProfile={selectedProfile}
        />
      ) : (
        <AnalystSidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onToggleSidebar={toggleSidebar} />
        <main className="flex-1 overflow-y-auto bg-background">
          {selectedProfile ? (
            <ProfileContentPanel
              profile={selectedProfile}
              onClose={() => setSelectedProfile(null)}
            />
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}
