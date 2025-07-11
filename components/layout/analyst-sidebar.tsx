"use client";

import type React from "react";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAuth } from "@/contexts/auth-context";

interface AnalystSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function AnalystSidebar({ collapsed, onToggle }: AnalystSidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  // Tooltip wrapper component for collapsed state
  const TooltipWrapper = ({
    children,
    content,
  }: {
    children: React.ReactNode;
    content: string;
  }) => {
    if (!collapsed) return <>{children}</>;

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>{children}</TooltipTrigger>
          <TooltipContent side="right" className="bg-card border-border">
            <p className="text-foreground">{content}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  return (
    <div
      className={`bg-card border-r border-border flex flex-col transition-all duration-300 ease-in-out ${
        collapsed ? "w-16" : "w-80"
      }`}
    >
      {/* Logo */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
            <BarChart3 className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <div className="flex-1">
              <h2 className="text-foreground font-semibold">Social Monitor</h2>
              <p className="text-muted-foreground text-sm">Analyst Portal</p>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft
              className={`h-4 w-4 transition-transform duration-300 ${
                collapsed ? "rotate-180" : ""
              }`}
            />
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4 overflow-y-auto">
        {!collapsed && (
          <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider mb-4">
            Navigation
          </p>
        )}
        <nav className="space-y-2">
          {/* Dashboard */}
          <TooltipWrapper content="Dashboard">
            <Link href="/">
              <Button
                variant="ghost"
                className={`w-full ${
                  collapsed ? "justify-center" : "justify-start"
                } text-left ${
                  pathname === "/"
                    ? "bg-purple-600/20 text-purple-600 dark:text-purple-400 border-r-2 border-purple-600 dark:border-purple-400"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                } ${collapsed ? "px-2" : "px-3"}`}
              >
                <LayoutDashboard
                  className={`h-5 w-5 ${collapsed ? "" : "mr-3"}`}
                />
                {!collapsed && "Dashboard"}
              </Button>
            </Link>
          </TooltipWrapper>

          {/* Profile List */}
          <TooltipWrapper content="Profile List">
            <Link href="/profiles">
              <Button
                variant="ghost"
                className={`w-full ${
                  collapsed ? "justify-center" : "justify-start"
                } text-left ${
                  pathname === "/profiles"
                    ? "bg-purple-600/20 text-purple-600 dark:text-purple-400 border-r-2 border-purple-600 dark:border-purple-400"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                } ${collapsed ? "px-2" : "px-3"}`}
              >
                <Users className={`h-5 w-5 ${collapsed ? "" : "mr-3"}`} />
                {!collapsed && "Profile List"}
              </Button>
            </Link>
          </TooltipWrapper>
        </nav>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-purple-600 text-white">
              {user?.name
                .split(" ")
                .map((n) => n[0])
                .join("") || "AN"}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1">
              <p className="text-foreground text-sm font-medium">
                {user?.name}
              </p>
              <p className="text-muted-foreground text-xs">{user?.email}</p>
            </div>
          )}
          {!collapsed && (
            <div className="flex space-x-1">
              <TooltipWrapper content="Settings">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </TooltipWrapper>
              <TooltipWrapper content="Logout">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground"
                  onClick={logout}
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </TooltipWrapper>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
