"use client";

import type React from "react";
import { useState } from "react";
import { Sidebar } from "./sidebar";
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

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        onProfileSelect={setSelectedProfile}
        selectedProfile={selectedProfile}
      />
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
