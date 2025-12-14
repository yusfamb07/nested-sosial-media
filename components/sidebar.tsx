"use client";

import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  User,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CaseFolder, Profile, SelectedItem } from "./folder-viewer";

interface SidebarProps {
  cases: CaseFolder[];
  selectedItem: SelectedItem | null;
  expandedItems: Set<string>;
  onSelectItem: (item: SelectedItem) => void;
  onToggleExpanded: (id: string) => void;
  onAddCase: (name: string, description?: string) => void;
  onAddSubcase: (caseId: string, name: string) => void;
  onAddProfile: (
    caseId: string,
    subcaseId: string,
    profile: Omit<Profile, "id">
  ) => void;
}

export function Sidebar({
  cases,
  selectedItem,
  expandedItems,
  onSelectItem,
  onToggleExpanded,
  onAddCase,
  onAddSubcase,
  onAddProfile,
}: SidebarProps) {
  const [newCaseName, setNewCaseName] = useState("");
  const [newCaseDescription, setNewCaseDescription] = useState("");
  const [newSubcaseName, setNewSubcaseName] = useState("");
  const [newProfileName, setNewProfileName] = useState("");
  const [newProfilePlatform, setNewProfilePlatform] = useState("");
  const [newProfileUsername, setNewProfileUsername] = useState("");
  const [addingToCase, setAddingToCase] = useState("");
  const [addingToSubcase, setAddingToSubcase] = useState("");

  const handleAddCase = () => {
    if (newCaseName.trim()) {
      onAddCase(newCaseName.trim(), newCaseDescription.trim() || undefined);
      setNewCaseName("");
      setNewCaseDescription("");
    }
  };

  const handleAddSubcase = () => {
    if (newSubcaseName.trim() && addingToCase) {
      onAddSubcase(addingToCase, newSubcaseName.trim());
      setNewSubcaseName("");
      setAddingToCase("");
    }
  };

  const handleAddProfile = () => {
    if (
      newProfileName.trim() &&
      newProfilePlatform &&
      newProfileUsername.trim() &&
      addingToCase &&
      addingToSubcase
    ) {
      onAddProfile(addingToCase, addingToSubcase, {
        name: newProfileName.trim(),
        platform: newProfilePlatform,
        username: newProfileUsername.trim(),
      });
      setNewProfileName("");
      setNewProfilePlatform("");
      setNewProfileUsername("");
      setAddingToCase("");
      setAddingToSubcase("");
    }
  };

  const isSelected = (
    type: string,
    caseId?: string,
    subcaseId?: string,
    profileId?: string
  ) => {
    if (!selectedItem) return false;
    return (
      selectedItem.type === type &&
      selectedItem.caseId === caseId &&
      selectedItem.subcaseId === subcaseId &&
      selectedItem.profileId === profileId
    );
  };

  return (
    <div className="w-80 bg-slate-800 border-r border-slate-700 flex flex-col">
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Categories</h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-1" />
                New Categories
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">
                  Add New Categories
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="case-name" className="text-slate-300">
                    Case Name
                  </Label>
                  <Input
                    id="case-name"
                    value={newCaseName}
                    onChange={(e) => setNewCaseName(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="Enter case name"
                  />
                </div>
                <div>
                  <Label htmlFor="case-description" className="text-slate-300">
                    Description (Optional)
                  </Label>
                  <Textarea
                    id="case-description"
                    value={newCaseDescription}
                    onChange={(e) => setNewCaseDescription(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="Enter case description"
                  />
                </div>
                <Button
                  onClick={handleAddCase}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Add Case
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          {cases.map((caseFolder) => (
            <div key={caseFolder.id} className="space-y-1">
              <div
                className={`flex items-center space-x-2 p-2 rounded-lg cursor-pointer hover:bg-slate-700 ${
                  isSelected("case", caseFolder.id)
                    ? "bg-slate-700 ring-1 ring-blue-500"
                    : ""
                }`}
                onClick={() =>
                  onSelectItem({ type: "case", caseId: caseFolder.id })
                }
              >
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-0 h-auto text-slate-400 hover:text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleExpanded(caseFolder.id);
                  }}
                >
                  {expandedItems.has(caseFolder.id) ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </Button>
                {expandedItems.has(caseFolder.id) ? (
                  <FolderOpen className="h-4 w-4 text-blue-400" />
                ) : (
                  <Folder className="h-4 w-4 text-blue-400" />
                )}
                <span className="text-white text-sm font-medium flex-1">
                  {caseFolder.name}
                </span>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-1 h-auto text-slate-400 hover:text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAddingToCase(caseFolder.id);
                      }}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-slate-800 border-slate-700">
                    <DialogHeader>
                      <DialogTitle className="text-white">
                        Add Subcase to {caseFolder.name}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label
                          htmlFor="subcase-name"
                          className="text-slate-300"
                        >
                          Subcase Name
                        </Label>
                        <Input
                          id="subcase-name"
                          value={newSubcaseName}
                          onChange={(e) => setNewSubcaseName(e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                          placeholder="Enter subcase name"
                        />
                      </div>
                      <Button
                        onClick={handleAddSubcase}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        Add Subcase
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {expandedItems.has(caseFolder.id) && (
                <div className="ml-6 space-y-1">
                  {caseFolder.subcases.map((subcase) => (
                    <div key={subcase.id} className="space-y-1">
                      <div
                        className={`flex items-center space-x-2 p-2 rounded-lg cursor-pointer hover:bg-slate-700 ${
                          isSelected("subcase", caseFolder.id, subcase.id)
                            ? "bg-slate-700 ring-1 ring-purple-500"
                            : ""
                        }`}
                        onClick={() =>
                          onSelectItem({
                            type: "subcase",
                            caseId: caseFolder.id,
                            subcaseId: subcase.id,
                          })
                        }
                      >
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-0 h-auto text-slate-400 hover:text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleExpanded(subcase.id);
                          }}
                        >
                          {expandedItems.has(subcase.id) ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </Button>
                        {expandedItems.has(subcase.id) ? (
                          <FolderOpen className="h-4 w-4 text-purple-400" />
                        ) : (
                          <Folder className="h-4 w-4 text-purple-400" />
                        )}
                        <span className="text-slate-300 text-sm flex-1">
                          {subcase.name}
                        </span>
                        <span className="text-xs text-slate-500">
                          ({subcase.profiles.length})
                        </span>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="p-1 h-auto text-slate-400 hover:text-white"
                              onClick={(e) => {
                                e.stopPropagation();
                                setAddingToCase(caseFolder.id);
                                setAddingToSubcase(subcase.id);
                              }}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-slate-800 border-slate-700">
                            <DialogHeader>
                              <DialogTitle className="text-white">
                                Add Profile to {subcase.name}
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label
                                  htmlFor="profile-name"
                                  className="text-slate-300"
                                >
                                  Profile Name
                                </Label>
                                <Input
                                  id="profile-name"
                                  value={newProfileName}
                                  onChange={(e) =>
                                    setNewProfileName(e.target.value)
                                  }
                                  className="bg-slate-700 border-slate-600 text-white"
                                  placeholder="Enter profile name"
                                />
                              </div>
                              <div>
                                <Label
                                  htmlFor="profile-platform"
                                  className="text-slate-300"
                                >
                                  Platform
                                </Label>
                                <Select
                                  value={newProfilePlatform}
                                  onValueChange={setNewProfilePlatform}
                                >
                                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                                    <SelectValue placeholder="Select platform" />
                                  </SelectTrigger>
                                  <SelectContent className="bg-slate-700 border-slate-600">
                                    <SelectItem value="Twitter">
                                      Twitter
                                    </SelectItem>
                                    <SelectItem value="Instagram">
                                      Instagram
                                    </SelectItem>
                                    <SelectItem value="Facebook">
                                      Facebook
                                    </SelectItem>
                                    <SelectItem value="LinkedIn">
                                      LinkedIn
                                    </SelectItem>
                                    <SelectItem value="TikTok">
                                      TikTok
                                    </SelectItem>
                                    <SelectItem value="YouTube">
                                      YouTube
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label
                                  htmlFor="profile-username"
                                  className="text-slate-300"
                                >
                                  Username
                                </Label>
                                <Input
                                  id="profile-username"
                                  value={newProfileUsername}
                                  onChange={(e) =>
                                    setNewProfileUsername(e.target.value)
                                  }
                                  className="bg-slate-700 border-slate-600 text-white"
                                  placeholder="@username"
                                />
                              </div>
                              <Button
                                onClick={handleAddProfile}
                                className="w-full bg-blue-600 hover:bg-blue-700"
                              >
                                Add Profile
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>

                      {expandedItems.has(subcase.id) && (
                        <div className="ml-6 space-y-1">
                          {subcase.profiles.map((profile) => (
                            <div
                              key={profile.id}
                              className={`flex items-center space-x-2 p-2 rounded-lg cursor-pointer hover:bg-slate-700 ${
                                isSelected(
                                  "profile",
                                  caseFolder.id,
                                  subcase.id,
                                  profile.id
                                )
                                  ? "bg-slate-700 ring-1 ring-green-500"
                                  : ""
                              }`}
                              onClick={() =>
                                onSelectItem({
                                  type: "profile",
                                  caseId: caseFolder.id,
                                  subcaseId: subcase.id,
                                  profileId: profile.id,
                                })
                              }
                            >
                              <User className="h-4 w-4 text-green-400" />
                              <div className="flex-1">
                                <div className="text-slate-300 text-sm">
                                  {profile.name}
                                </div>
                                <div className="text-xs text-slate-500">
                                  {profile.platform} • {profile.username}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
