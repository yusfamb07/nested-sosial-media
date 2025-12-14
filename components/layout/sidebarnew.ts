"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  FolderOpen,
  BarChart3,
  Settings,
  ChevronRight,
  ChevronDown,
  Folder,
  User,
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onProfileSelect: (profile: SelectedProfile | null) => void;
  selectedProfile: SelectedProfile | null;
}

interface SelectedProfile {
  id: string;
  name: string;
  platform: string;
  username: string;
  caseId: string;
  subcaseId: string;
}

// Add these interfaces
interface Profile {
  id: string;
  name: string;
  platform: string;
  username: string;
  avatar?: string;
}

interface Subcase {
  id: string;
  name: string;
  profiles: Profile[];
  createdAt: string;
}

interface CaseFolder {
  id: string;
  name: string;
  description?: string;
  subcases: Subcase[];
  createdAt: string;
  status: "active" | "completed" | "paused";
}

export function Sidebar({
  collapsed,
  onProfileSelect,
  selectedProfile,
}: SidebarProps) {
  const pathname = usePathname();

  // Categories state
  const [cases, setCases] = useState<CaseFolder[]>([
    {
      id: "1",
      name: "Political Campaign 2024",
      description: "Monitoring political discourse and sentiment",
      status: "active",
      createdAt: "2024-01-15",
      subcases: [
        {
          id: "1-1",
          name: "Twitter Analysis",
          createdAt: "2024-01-16",
          profiles: [
            {
              id: "1-1-1",
              name: "John Politician",
              platform: "Twitter",
              username: "@johnpol",
            },
            {
              id: "1-1-2",
              name: "Campaign Official",
              platform: "Twitter",
              username: "@campaign2024",
            },
          ],
        },
        {
          id: "1-2",
          name: "Instagram Monitoring",
          createdAt: "2024-01-17",
          profiles: [
            {
              id: "1-2-1",
              name: "Political Influencer",
              platform: "Instagram",
              username: "@polinfluencer",
            },
          ],
        },
      ],
    },
    {
      id: "2",
      name: "Brand Reputation Analysis",
      description: "Tracking brand mentions and sentiment",
      status: "completed",
      createdAt: "2024-01-10",
      subcases: [
        {
          id: "2-1",
          name: "Social Media Mentions",
          createdAt: "2024-01-11",
          profiles: [
            {
              id: "2-1-1",
              name: "Brand Account",
              platform: "Facebook",
              username: "@brandofficial",
            },
          ],
        },
      ],
    },
  ]);

  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [caseManagementExpanded, setCaseManagementExpanded] = useState(false);

  // Form states
  const [newCaseName, setNewCaseName] = useState("");
  const [newCaseDescription, setNewCaseDescription] = useState("");
  const [newSubcaseName, setNewSubcaseName] = useState("");
  const [newProfileName, setNewProfileName] = useState("");
  const [newProfilePlatform, setNewProfilePlatform] = useState("");
  const [newProfileUsername, setNewProfileUsername] = useState("");
  const [addingToCase, setAddingToCase] = useState("");
  const [addingToSubcase, setAddingToSubcase] = useState("");

  const [editingCase, setEditingCase] = useState<CaseFolder | null>(null);
  const [editingSubcase, setEditingSubcase] = useState<{
    case: CaseFolder;
    subcase: Subcase;
  } | null>(null);
  const [editingProfile, setEditingProfile] = useState<{
    case: CaseFolder;
    subcase: Subcase;
    profile: Profile;
  } | null>(null);
  const [editCaseName, setEditCaseName] = useState("");
  const [editCaseDescription, setEditCaseDescription] = useState("");
  const [editSubcaseName, setEditSubcaseName] = useState("");
  const [editProfileName, setEditProfileName] = useState("");
  const [editProfilePlatform, setEditProfilePlatform] = useState("");
  const [editProfileUsername, setEditProfileUsername] = useState("");

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const addCase = (name: string, description?: string) => {
    const newCase: CaseFolder = {
      id: Date.now().toString(),
      name,
      description,
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
      subcases: [],
    };
    setCases([...cases, newCase]);
  };

  const addSubcase = (caseId: string, name: string) => {
    setCases(
      cases.map((c) =>
        c.id === caseId
          ? {
              ...c,
              subcases: [
                ...c.subcases,
                {
                  id: `${caseId}-${Date.now()}`,
                  name,
                  createdAt: new Date().toISOString().split("T")[0],
                  profiles: [],
                },
              ],
            }
          : c
      )
    );
  };

  const addProfile = (
    caseId: string,
    subcaseId: string,
    profile: Omit<Profile, "id">
  ) => {
    setCases(
      cases.map((c) =>
        c.id === caseId
          ? {
              ...c,
              subcases: c.subcases.map((s) =>
                s.id === subcaseId
                  ? {
                      ...s,
                      profiles: [
                        ...s.profiles,
                        { ...profile, id: `${subcaseId}-${Date.now()}` },
                      ],
                    }
                  : s
              ),
            }
          : c
      )
    );
  };

  const handleAddCase = () => {
    if (newCaseName.trim()) {
      addCase(newCaseName.trim(), newCaseDescription.trim() || undefined);
      setNewCaseName("");
      setNewCaseDescription("");
    }
  };

  const handleAddSubcase = () => {
    if (newSubcaseName.trim() && addingToCase) {
      addSubcase(addingToCase, newSubcaseName.trim());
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
      addProfile(addingToCase, addingToSubcase, {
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

  const handleEditCase = (caseFolder: CaseFolder) => {
    setEditingCase(caseFolder);
    setEditCaseName(caseFolder.name);
    setEditCaseDescription(caseFolder.description || "");
  };

  const handleUpdateCase = () => {
    if (editingCase && editCaseName.trim()) {
      setCases(
        cases.map((c) =>
          c.id === editingCase.id
            ? {
                ...c,
                name: editCaseName.trim(),
                description: editCaseDescription.trim() || undefined,
              }
            : c
        )
      );
      setEditingCase(null);
      setEditCaseName("");
      setEditCaseDescription("");
    }
  };

  const handleEditSubcase = (caseFolder: CaseFolder, subcase: Subcase) => {
    setEditingSubcase({ case: caseFolder, subcase });
    setEditSubcaseName(subcase.name);
  };

  const handleUpdateSubcase = () => {
    if (editingSubcase && editSubcaseName.trim()) {
      setCases(
        cases.map((c) =>
          c.id === editingSubcase.case.id
            ? {
                ...c,
                subcases: c.subcases.map((s) =>
                  s.id === editingSubcase.subcase.id
                    ? { ...s, name: editSubcaseName.trim() }
                    : s
                ),
              }
            : c
        )
      );
      setEditingSubcase(null);
      setEditSubcaseName("");
    }
  };

  const handleEditProfile = (
    caseFolder: CaseFolder,
    subcase: Subcase,
    profile: Profile
  ) => {
    setEditingProfile({ case: caseFolder, subcase, profile });
    setEditProfileName(profile.name);
    setEditProfilePlatform(profile.platform);
    setEditProfileUsername(profile.username);
  };

  const handleUpdateProfile = () => {
    if (
      editingProfile &&
      editProfileName.trim() &&
      editProfilePlatform &&
      editProfileUsername.trim()
    ) {
      setCases(
        cases.map((c) =>
          c.id === editingProfile.case.id
            ? {
                ...c,
                subcases: c.subcases.map((s) =>
                  s.id === editingProfile.subcase.id
                    ? {
                        ...s,
                        profiles: s.profiles.map((p) =>
                          p.id === editingProfile.profile.id
                            ? {
                                ...p,
                                name: editProfileName.trim(),
                                platform: editProfilePlatform,
                                username: editProfileUsername.trim(),
                              }
                            : p
                        ),
                      }
                    : s
                ),
              }
            : c
        )
      );
      setEditingProfile(null);
      setEditProfileName("");
      setEditProfilePlatform("");
      setEditProfileUsername("");
    }
  };

  const handleDeleteCase = (caseId: string) => {
    setCases(cases.filter((c) => c.id !== caseId));
  };

  const handleDeleteSubcase = (caseId: string, subcaseId: string) => {
    setCases(
      cases.map((c) =>
        c.id === caseId
          ? { ...c, subcases: c.subcases.filter((s) => s.id !== subcaseId) }
          : c
      )
    );
  };

  const handleDeleteProfile = (
    caseId: string,
    subcaseId: string,
    profileId: string
  ) => {
    setCases(
      cases.map((c) =>
        c.id === caseId
          ? {
              ...c,
              subcases: c.subcases.map((s) =>
                s.id === subcaseId
                  ? {
                      ...s,
                      profiles: s.profiles.filter((p) => p.id !== profileId),
                    }
                  : s
              ),
            }
          : c
      )
    );
  };

  const isProfileSelected = (profileId: string) => {
    return selectedProfile?.id === profileId;
  };

  const handleProfileClick = (
    profile: Profile,
    caseId: string,
    subcaseId: string
  ) => {
    const selectedProfileData: SelectedProfile = {
      id: profile.id,
      name: profile.name,
      platform: profile.platform,
      username: profile.username,
      caseId,
      subcaseId,
    };
    onProfileSelect(selectedProfileData);
  };

  return (
    <div
      className={`bg-card border-r border-border flex flex-col transition-all duration-300 ${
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
            <div>
              <h2 className="text-foreground font-semibold">
                Deep Profilling Analytics
              </h2>
              <p className="text-muted-foreground text-sm">
                Analytics Platform
              </p>
            </div>
          )}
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
          <Link href="/">
            <Button
              variant="ghost"
              onClick={() => onProfileSelect(null)}
              className={`w-full justify-start text-left ${
                pathname === "/" && !caseManagementExpanded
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

          {/* Categories with nested structure */}
          <div className="space-y-1">
            <Button
              variant="ghost"
              onClick={() => setCaseManagementExpanded(!caseManagementExpanded)}
              className={`w-full justify-start text-left ${
                caseManagementExpanded
                  ? "bg-purple-600/20 text-purple-600 dark:text-purple-400"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              } ${collapsed ? "px-2" : "px-3"}`}
            >
              {!collapsed && (
                <ChevronRight
                  className={`h-4 w-4 mr-2 transition-transform ${
                    caseManagementExpanded ? "rotate-90" : ""
                  }`}
                />
              )}
              <FolderOpen className={`h-5 w-5 ${collapsed ? "" : "mr-3"}`} />
              {!collapsed && "Categories"}
            </Button>

            {/* Nested Categories Structure */}
            {caseManagementExpanded && !collapsed && (
              <div className="ml-4 space-y-1 border-l border-border pl-4">
                {/* Add New Categories Button */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-accent"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      New Categories
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card border-border">
                    <DialogHeader>
                      <DialogTitle className="text-foreground">
                        Add New Categories
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label
                          htmlFor="case-name"
                          className="text-muted-foreground"
                        >
                          Case Name
                        </Label>
                        <Input
                          id="case-name"
                          value={newCaseName}
                          onChange={(e) => setNewCaseName(e.target.value)}
                          className="bg-background border-input text-foreground"
                          placeholder="Enter case name"
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="case-description"
                          className="text-muted-foreground"
                        >
                          Description (Optional)
                        </Label>
                        <Textarea
                          id="case-description"
                          value={newCaseDescription}
                          onChange={(e) =>
                            setNewCaseDescription(e.target.value)
                          }
                          className="bg-background border-input text-foreground"
                          placeholder="Enter case description"
                        />
                      </div>
                      <Button
                        onClick={handleAddCase}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Add Case
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                {/* Cases List */}
                {cases.map((caseFolder) => (
                  <div key={caseFolder.id} className="space-y-1">
                    <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-accent group">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="p-0 h-auto text-muted-foreground hover:text-foreground"
                        onClick={() => toggleExpanded(caseFolder.id)}
                      >
                        {expandedItems.has(caseFolder.id) ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </Button>
                      {expandedItems.has(caseFolder.id) ? (
                        <FolderOpen className="h-4 w-4 text-blue-500" />
                      ) : (
                        <Folder className="h-4 w-4 text-blue-500" />
                      )}
                      <span className="text-foreground text-sm font-medium flex-1 truncate">
                        {caseFolder.name}
                      </span>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="p-1 h-auto text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="bg-card border-border">
                          <Dialog>
                            <DialogTrigger asChild>
                              <DropdownMenuItem
                                onSelect={(e) => {
                                  e.preventDefault();
                                  setAddingToCase(caseFolder.id);
                                }}
                                className="text-foreground hover:bg-accent cursor-pointer"
                              >
                                <Plus className="h-4 w-4 mr-2" />
                                Add Subcase
                              </DropdownMenuItem>
                            </DialogTrigger>
                            <DialogContent className="bg-card border-border">
                              <DialogHeader>
                                <DialogTitle className="text-foreground">
                                  Add Subcase to {caseFolder.name}
                                </DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label
                                    htmlFor="subcase-name"
                                    className="text-muted-foreground"
                                  >
                                    Subcase Name
                                  </Label>
                                  <Input
                                    id="subcase-name"
                                    value={newSubcaseName}
                                    onChange={(e) =>
                                      setNewSubcaseName(e.target.value)
                                    }
                                    className="bg-background border-input text-foreground"
                                    placeholder="Enter subcase name"
                                  />
                                </div>
                                <Button
                                  onClick={handleAddSubcase}
                                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                  Add Subcase
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>

                          <Dialog>
                            <DialogTrigger asChild>
                              <DropdownMenuItem
                                onSelect={(e) => {
                                  e.preventDefault();
                                  handleEditCase(caseFolder);
                                }}
                                className="text-foreground hover:bg-accent cursor-pointer"
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Case
                              </DropdownMenuItem>
                            </DialogTrigger>
                            <DialogContent className="bg-card border-border">
                              <DialogHeader>
                                <DialogTitle className="text-foreground">
                                  Edit Case
                                </DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label
                                    htmlFor="edit-case-name"
                                    className="text-muted-foreground"
                                  >
                                    Case Name
                                  </Label>
                                  <Input
                                    id="edit-case-name"
                                    value={editCaseName}
                                    onChange={(e) =>
                                      setEditCaseName(e.target.value)
                                    }
                                    className="bg-background border-input text-foreground"
                                    placeholder="Enter case name"
                                  />
                                </div>
                                <div>
                                  <Label
                                    htmlFor="edit-case-description"
                                    className="text-muted-foreground"
                                  >
                                    Description (Optional)
                                  </Label>
                                  <Textarea
                                    id="edit-case-description"
                                    value={editCaseDescription}
                                    onChange={(e) =>
                                      setEditCaseDescription(e.target.value)
                                    }
                                    className="bg-background border-input text-foreground"
                                    placeholder="Enter case description"
                                  />
                                </div>
                                <Button
                                  onClick={handleUpdateCase}
                                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                  Update Case
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>

                          <Dialog>
                            <DialogTrigger asChild>
                              <DropdownMenuItem
                                onSelect={(e) => e.preventDefault()}
                                className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Case
                              </DropdownMenuItem>
                            </DialogTrigger>
                            <DialogContent className="bg-card border-border">
                              <DialogHeader>
                                <DialogTitle className="text-foreground">
                                  Delete Case
                                </DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <p className="text-muted-foreground">
                                  Are you sure you want to delete "
                                  {caseFolder.name}"? This action cannot be
                                  undone and will also delete all subcases and
                                  profiles within this case.
                                </p>
                                <div className="flex space-x-2">
                                  <Button
                                    onClick={() =>
                                      handleDeleteCase(caseFolder.id)
                                    }
                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                                  >
                                    Delete Case
                                  </Button>
                                  <DialogTrigger asChild>
                                    <Button
                                      variant="outline"
                                      className="flex-1 bg-transparent"
                                    >
                                      Cancel
                                    </Button>
                                  </DialogTrigger>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    {/* Subcases */}
                    {expandedItems.has(caseFolder.id) && (
                      <div className="ml-6 space-y-1">
                        {caseFolder.subcases.map((subcase) => (
                          <div key={subcase.id} className="space-y-1">
                            <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-accent group">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="p-0 h-auto text-muted-foreground hover:text-foreground"
                                onClick={() => toggleExpanded(subcase.id)}
                              >
                                {expandedItems.has(subcase.id) ? (
                                  <ChevronDown className="h-4 w-4" />
                                ) : (
                                  <ChevronRight className="h-4 w-4" />
                                )}
                              </Button>
                              {expandedItems.has(subcase.id) ? (
                                <FolderOpen className="h-4 w-4 text-purple-500" />
                              ) : (
                                <Folder className="h-4 w-4 text-purple-500" />
                              )}
                              <span className="text-muted-foreground text-sm flex-1 truncate">
                                {subcase.name}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                ({subcase.profiles.length})
                              </span>

                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="p-1 h-auto text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100"
                                  >
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="bg-card border-border">
                                  <Dialog>
                                    <DialogTrigger asChild>
                                      <DropdownMenuItem
                                        onSelect={(e) => {
                                          e.preventDefault();
                                          setAddingToCase(caseFolder.id);
                                          setAddingToSubcase(subcase.id);
                                        }}
                                        className="text-foreground hover:bg-accent cursor-pointer"
                                      >
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add Profile
                                      </DropdownMenuItem>
                                    </DialogTrigger>
                                    <DialogContent className="bg-card border-border">
                                      <DialogHeader>
                                        <DialogTitle className="text-foreground">
                                          Add Profile to {subcase.name}
                                        </DialogTitle>
                                      </DialogHeader>
                                      <div className="space-y-4">
                                        <div>
                                          <Label
                                            htmlFor="profile-name"
                                            className="text-muted-foreground"
                                          >
                                            Profile Name
                                          </Label>
                                          <Input
                                            id="profile-name"
                                            value={newProfileName}
                                            onChange={(e) =>
                                              setNewProfileName(e.target.value)
                                            }
                                            className="bg-background border-input text-foreground"
                                            placeholder="Enter profile name"
                                          />
                                        </div>
                                        <div>
                                          <Label
                                            htmlFor="profile-platform"
                                            className="text-muted-foreground"
                                          >
                                            Platform
                                          </Label>
                                          <Select
                                            value={newProfilePlatform}
                                            onValueChange={
                                              setNewProfilePlatform
                                            }
                                          >
                                            <SelectTrigger className="bg-background border-input text-foreground">
                                              <SelectValue placeholder="Select platform" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-card border-border">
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
                                            className="text-muted-foreground"
                                          >
                                            Username
                                          </Label>
                                          <Input
                                            id="profile-username"
                                            value={newProfileUsername}
                                            onChange={(e) =>
                                              setNewProfileUsername(
                                                e.target.value
                                              )
                                            }
                                            className="bg-background border-input text-foreground"
                                            placeholder="@username"
                                          />
                                        </div>
                                        <Button
                                          onClick={handleAddProfile}
                                          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                        >
                                          Add Profile
                                        </Button>
                                      </div>
                                    </DialogContent>
                                  </Dialog>

                                  <Dialog>
                                    <DialogTrigger asChild>
                                      <DropdownMenuItem
                                        onSelect={(e) => {
                                          e.preventDefault();
                                          handleEditSubcase(
                                            caseFolder,
                                            subcase
                                          );
                                        }}
                                        className="text-foreground hover:bg-accent cursor-pointer"
                                      >
                                        <Edit className="h-4 w-4 mr-2" />
                                        Edit Subcase
                                      </DropdownMenuItem>
                                    </DialogTrigger>
                                    <DialogContent className="bg-card border-border">
                                      <DialogHeader>
                                        <DialogTitle className="text-foreground">
                                          Edit Subcase
                                        </DialogTitle>
                                      </DialogHeader>
                                      <div className="space-y-4">
                                        <div>
                                          <Label
                                            htmlFor="edit-subcase-name"
                                            className="text-muted-foreground"
                                          >
                                            Subcase Name
                                          </Label>
                                          <Input
                                            id="edit-subcase-name"
                                            value={editSubcaseName}
                                            onChange={(e) =>
                                              setEditSubcaseName(e.target.value)
                                            }
                                            className="bg-background border-input text-foreground"
                                            placeholder="Enter subcase name"
                                          />
                                        </div>
                                        <Button
                                          onClick={handleUpdateSubcase}
                                          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                        >
                                          Update Subcase
                                        </Button>
                                      </div>
                                    </DialogContent>
                                  </Dialog>

                                  <Dialog>
                                    <DialogTrigger asChild>
                                      <DropdownMenuItem
                                        onSelect={(e) => e.preventDefault()}
                                        className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer"
                                      >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Delete Subcase
                                      </DropdownMenuItem>
                                    </DialogTrigger>
                                    <DialogContent className="bg-card border-border">
                                      <DialogHeader>
                                        <DialogTitle className="text-foreground">
                                          Delete Subcase
                                        </DialogTitle>
                                      </DialogHeader>
                                      <div className="space-y-4">
                                        <p className="text-muted-foreground">
                                          Are you sure you want to delete "
                                          {subcase.name}"? This action cannot be
                                          undone and will also delete all
                                          profiles within this subcase.
                                        </p>
                                        <div className="flex space-x-2">
                                          <Button
                                            onClick={() =>
                                              handleDeleteSubcase(
                                                caseFolder.id,
                                                subcase.id
                                              )
                                            }
                                            className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                                          >
                                            Delete Subcase
                                          </Button>
                                          <DialogTrigger asChild>
                                            <Button
                                              variant="outline"
                                              className="flex-1 bg-transparent"
                                            >
                                              Cancel
                                            </Button>
                                          </DialogTrigger>
                                        </div>
                                      </div>
                                    </DialogContent>
                                  </Dialog>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>

                            {/* Profiles */}
                            {expandedItems.has(subcase.id) && (
                              <div className="ml-6 space-y-1">
                                {subcase.profiles.map((profile) => (
                                  <div
                                    key={profile.id}
                                    className={`flex items-center space-x-2 p-2 rounded-lg hover:bg-accent cursor-pointer ${
                                      isProfileSelected(profile.id)
                                        ? "bg-accent ring-1 ring-green-500"
                                        : ""
                                    }`}
                                    onClick={() =>
                                      handleProfileClick(
                                        profile,
                                        caseFolder.id,
                                        subcase.id
                                      )
                                    }
                                  >
                                    <User className="h-4 w-4 text-green-500" />
                                    <div className="flex-1 min-w-0">
                                      <div className="text-muted-foreground text-sm truncate">
                                        {profile.name}
                                      </div>
                                      <div className="text-xs text-muted-foreground truncate">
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
            )}
          </div>
        </nav>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-purple-600 text-white">
              AD
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1">
              <p className="text-foreground text-sm font-medium">Admin User</p>
              <p className="text-muted-foreground text-xs">admin@company.com</p>
            </div>
          )}
          {!collapsed && (
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
            >
              <Settings className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
