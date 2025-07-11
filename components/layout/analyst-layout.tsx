"use client";

import type React from "react";

import { useState } from "react";
import { AnalystSidebar } from "./analyst-sidebar";
import { Header } from "./header";

interface AnalystLayoutProps {
  children: React.ReactNode;
}

export function AnalystLayout({ children }: AnalystLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="flex h-screen bg-background">
      <AnalystSidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onToggleSidebar={toggleSidebar} />
        <main className="flex-1 overflow-y-auto bg-background">{children}</main>
      </div>
    </div>
  );
}
