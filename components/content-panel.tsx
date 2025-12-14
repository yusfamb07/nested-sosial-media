"use client";

import type { CaseFolder, SelectedItem } from "./folder-viewer";
import { ContentTab } from "./tabs/content-tab";
import { AnalyticTab } from "./tabs/analytic-tab";
import { ProfileTab } from "./tabs/profile-tab";
import { NetworkMapTab } from "./tabs/network-map-tab";
import { PhotoTab } from "./tabs/photo-tab";
import { Button } from "@/components/ui/button";

interface ContentPanelProps {
  cases: CaseFolder[];
  selectedItem: SelectedItem | null;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function ContentPanel({
  cases,
  selectedItem,
  activeTab,
  onTabChange,
}: ContentPanelProps) {
  if (!selectedItem) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-white mb-2">
            Welcome to Deep Profilling Analytics
          </h3>
          <p className="text-slate-400">
            Select a case, subcase, or profile from the sidebar to get started
          </p>
        </div>
      </div>
    );
  }

  const selectedCase = cases.find((c) => c.id === selectedItem.caseId);
  const selectedSubcase = selectedCase?.subcases.find(
    (s) => s.id === selectedItem.subcaseId
  );
  const selectedProfile = selectedSubcase?.profiles.find(
    (p) => p.id === selectedItem.profileId
  );

  if (selectedItem.type === "case") {
    return (
      <div className="flex-1 p-6 bg-slate-900">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            {selectedCase?.name}
          </h2>
          {selectedCase?.description && (
            <p className="text-slate-400">{selectedCase.description}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">Subcases</h3>
            <p className="text-3xl font-bold text-blue-400">
              {selectedCase?.subcases.length || 0}
            </p>
            <p className="text-slate-400 text-sm">Total subcases</p>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">Profiles</h3>
            <p className="text-3xl font-bold text-purple-400">
              {selectedCase?.subcases.reduce(
                (acc, sub) => acc + sub.profiles.length,
                0
              ) || 0}
            </p>
            <p className="text-slate-400 text-sm">Total profiles</p>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">Status</h3>
            <span
              className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                selectedCase?.status === "active"
                  ? "bg-green-900 text-green-300"
                  : selectedCase?.status === "completed"
                  ? "bg-blue-900 text-blue-300"
                  : "bg-yellow-900 text-yellow-300"
              }`}
            >
              {selectedCase?.status}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (selectedItem.type === "subcase") {
    return (
      <div className="flex-1 p-6 bg-slate-900">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            {selectedSubcase?.name}
          </h2>
          <p className="text-slate-400">Subcase in {selectedCase?.name}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">Profiles</h3>
            <p className="text-3xl font-bold text-green-400">
              {selectedSubcase?.profiles.length || 0}
            </p>
            <p className="text-slate-400 text-sm">Monitored profiles</p>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">Created</h3>
            <p className="text-white">{selectedSubcase?.createdAt}</p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Profiles in this Subcase
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedSubcase?.profiles.map((profile) => (
              <div
                key={profile.id}
                className="bg-slate-800 rounded-lg p-4 border border-slate-700"
              >
                <h4 className="font-medium text-white">{profile.name}</h4>
                <p className="text-slate-400 text-sm">{profile.platform}</p>
                <p className="text-slate-500 text-sm">{profile.username}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (selectedItem.type === "profile" && selectedProfile) {
    const tabs = [
      { id: "content", label: "Content" },
      { id: "analytic", label: "Analytics" },
      { id: "profile", label: "Profile" },
      { id: "network", label: "Network Map" },
      { id: "photo", label: "Photos" },
    ];

    return (
      <div className="flex-1 flex flex-col bg-slate-900">
        <div className="border-b border-slate-700 bg-slate-800">
          <div className="px-6 py-4">
            <h2 className="text-xl font-bold text-white mb-1">
              {selectedProfile.name}
            </h2>
            <p className="text-slate-400">
              {selectedProfile.platform} • {selectedProfile.username}
            </p>
          </div>

          <div className="px-6">
            <nav className="flex space-x-8">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant="ghost"
                  className={`px-0 py-3 border-b-2 rounded-none ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-400"
                      : "border-transparent text-slate-400 hover:text-white"
                  }`}
                  onClick={() => onTabChange(tab.id)}
                >
                  {tab.label}
                </Button>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {activeTab === "content" && <ContentTab profile={selectedProfile} />}
          {activeTab === "analytic" && (
            <AnalyticTab profile={selectedProfile} />
          )}
          {activeTab === "profile" && <ProfileTab profile={selectedProfile} />}
          {activeTab === "network" && (
            <NetworkMapTab profile={selectedProfile} />
          )}
          {activeTab === "photo" && <PhotoTab profile={selectedProfile} />}
        </div>
      </div>
    );
  }

  return null;
}
