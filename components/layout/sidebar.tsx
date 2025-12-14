"use client";

import { useState, useEffect } from "react";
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
  FileText,
  Network,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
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

// Affiliate interface for nested items
interface Affiliate {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
}

// Category interface with affiliates
interface Category {
  id: string;
  name: string;
  description?: string;
  clusterCount: number;
  themeCount: number;
  createdAt: string;
  status: "active" | "completed" | "paused";
  affiliates: Affiliate[]; // NEW
}

// Fixed menu items for each category
interface MenuItem {
  id: string;
  label: string;
  icon: typeof BarChart3;
  color: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    color: "text-blue-500",
  },
  {
    id: "contents",
    label: "Contents",
    icon: FileText,
    color: "text-purple-500",
  },
  { id: "profiles", label: "Profiles", icon: User, color: "text-green-500" },
  {
    id: "network",
    label: "Network Map",
    icon: Network,
    color: "text-orange-500",
  },
];

export function Sidebar({ collapsed, onProfileSelect }: SidebarProps) {
  const pathname = usePathname();

  // Categories state with affiliates
  const [categories, setCategories] = useState<Category[]>([
    {
      id: "semua-prominents",
      name: "Semua Prominents",
      clusterCount: 6,
      themeCount: 109,
      status: "active",
      createdAt: "2024-01-15",
      affiliates: [
        {
          id: "aff-1",
          name: "Government Authorities",
          createdAt: "2024-01-15",
        },
        { id: "aff-2", name: "Political Parties", createdAt: "2024-01-15" },
        { id: "aff-3", name: "Media Organizations", createdAt: "2024-01-15" },
      ],
    },
    {
      id: "political-campaign",
      name: "Political Campaign 2024",
      description: "Monitoring political discourse and sentiment",
      clusterCount: 3,
      themeCount: 45,
      status: "active",
      createdAt: "2024-01-15",
      affiliates: [
        { id: "pol-1", name: "Campaign Team A", createdAt: "2024-01-15" },
        { id: "pol-2", name: "Campaign Team B", createdAt: "2024-01-15" },
      ],
    },
    {
      id: "brand-reputation",
      name: "Brand Reputation Analysis",
      description: "Tracking brand mentions and sentiment",
      clusterCount: 2,
      themeCount: 28,
      status: "completed",
      createdAt: "2024-01-10",
      affiliates: [],
    },
  ]);

  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [caseManagementExpanded, setCaseManagementExpanded] = useState(false);

  // Form states for Category
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryDescription, setNewCategoryDescription] = useState("");
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editCategoryName, setEditCategoryName] = useState("");
  const [editCategoryDescription, setEditCategoryDescription] = useState("");

  // Form states for Affiliate
  const [newAffiliateName, setNewAffiliateName] = useState("");
  const [newAffiliateDescription, setNewAffiliateDescription] = useState("");
  const [addingToCategory, setAddingToCategory] = useState("");
  const [editingAffiliate, setEditingAffiliate] = useState<{
    category: Category;
    affiliate: Affiliate;
  } | null>(null);
  const [editAffiliateName, setEditAffiliateName] = useState("");
  const [editAffiliateDescription, setEditAffiliateDescription] = useState("");

  // Auto-expand categories and affiliate sections that have active menu items
  useEffect(() => {
    categories.forEach((category) => {
      if (pathname.startsWith(`/${category.id}/`)) {
        setExpandedItems((prev) => {
          const newExpanded = new Set(prev);
          let changed = false;

          if (!newExpanded.has(category.id)) {
            newExpanded.add(category.id);
            changed = true;
          }

          if (pathname.includes("/affiliate/")) {
            const affiliateKey = `${category.id}-affiliate`;
            if (!newExpanded.has(affiliateKey)) {
              newExpanded.add(affiliateKey);
              changed = true;
            }
          }

          return changed ? newExpanded : prev;
        });
      }
    });
  }, [pathname, categories]);

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  // Category CRUD
  const addCategory = (name: string, description?: string) => {
    const newCategory: Category = {
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
      description,
      status: "active",
      clusterCount: 0,
      themeCount: 0,
      affiliates: [],
      createdAt: new Date().toISOString().split("T")[0],
    };
    setCategories([...categories, newCategory]);
  };

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      addCategory(
        newCategoryName.trim(),
        newCategoryDescription.trim() || undefined
      );
      setNewCategoryName("");
      setNewCategoryDescription("");
    }
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setEditCategoryName(category.name);
    setEditCategoryDescription(category.description || "");
  };

  const handleUpdateCategory = () => {
    if (editingCategory && editCategoryName.trim()) {
      setCategories(
        categories.map((c) =>
          c.id === editingCategory.id
            ? {
                ...c,
                name: editCategoryName.trim(),
                description: editCategoryDescription.trim() || undefined,
              }
            : c
        )
      );
      setEditingCategory(null);
      setEditCategoryName("");
      setEditCategoryDescription("");
    }
  };

  const handleDeleteCategory = (categoryId: string) => {
    setCategories(categories.filter((c) => c.id !== categoryId));
  };

  // Affiliate CRUD
  const addAffiliate = (
    categoryId: string,
    name: string,
    description?: string
  ) => {
    setCategories(
      categories.map((c) =>
        c.id === categoryId
          ? {
              ...c,
              affiliates: [
                ...c.affiliates,
                {
                  id: `${categoryId}-aff-${Date.now()}`,
                  name,
                  description,
                  createdAt: new Date().toISOString().split("T")[0],
                },
              ],
            }
          : c
      )
    );
  };

  const handleAddAffiliate = () => {
    if (newAffiliateName.trim() && addingToCategory) {
      addAffiliate(
        addingToCategory,
        newAffiliateName.trim(),
        newAffiliateDescription.trim() || undefined
      );
      setNewAffiliateName("");
      setNewAffiliateDescription("");
      setAddingToCategory("");
    }
  };

  const handleEditAffiliate = (category: Category, affiliate: Affiliate) => {
    setEditingAffiliate({ category, affiliate });
    setEditAffiliateName(affiliate.name);
    setEditAffiliateDescription(affiliate.description || "");
  };

  const handleUpdateAffiliate = () => {
    if (editingAffiliate && editAffiliateName.trim()) {
      setCategories(
        categories.map((c) =>
          c.id === editingAffiliate.category.id
            ? {
                ...c,
                affiliates: c.affiliates.map((a) =>
                  a.id === editingAffiliate.affiliate.id
                    ? {
                        ...a,
                        name: editAffiliateName.trim(),
                        description:
                          editAffiliateDescription.trim() || undefined,
                      }
                    : a
                ),
              }
            : c
        )
      );
      setEditingAffiliate(null);
      setEditAffiliateName("");
      setEditAffiliateDescription("");
    }
  };

  const handleDeleteAffiliate = (categoryId: string, affiliateId: string) => {
    setCategories(
      categories.map((c) =>
        c.id === categoryId
          ? {
              ...c,
              affiliates: c.affiliates.filter((a) => a.id !== affiliateId),
            }
          : c
      )
    );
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
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
            <Network className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div>
              <h2 className="text-foreground font-semibold">
                Deep Profiling Analytics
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
          <div className="flex items-center justify-between mb-4">
            <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">
              Navigation
            </p>
            {/* More dropdown for Add Category */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="bg-card border-border"
              >
                <Dialog>
                  <DialogTrigger asChild>
                    <DropdownMenuItem
                      onSelect={(e) => e.preventDefault()}
                      className="text-foreground hover:bg-accent cursor-pointer"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </DropdownMenuItem>
                  </DialogTrigger>
                  <DialogContent className="bg-card border-border">
                    <DialogHeader>
                      <DialogTitle className="text-foreground">
                        Add New Category
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label
                          htmlFor="category-name"
                          className="text-muted-foreground"
                        >
                          Category Name
                        </Label>
                        <Input
                          id="category-name"
                          value={newCategoryName}
                          onChange={(e) => setNewCategoryName(e.target.value)}
                          className="bg-background border-input text-foreground"
                          placeholder="Enter category name"
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="category-description"
                          className="text-muted-foreground"
                        >
                          Description (Optional)
                        </Label>
                        <Textarea
                          id="category-description"
                          value={newCategoryDescription}
                          onChange={(e) =>
                            setNewCategoryDescription(e.target.value)
                          }
                          className="bg-background border-input text-foreground"
                          placeholder="Enter category description"
                        />
                      </div>
                      <Button
                        onClick={handleAddCategory}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Add Category
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
        <nav className="space-y-2">
          {/* Dashboard */}
          <Link href="/">
            <Button
              variant="ghost"
              onClick={() => onProfileSelect(null)}
              className={`w-full justify-start text-left ${
                pathname === "/"
                  ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600 dark:border-blue-400"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              } ${collapsed ? "px-2" : "px-3"}`}
            >
              <LayoutDashboard
                className={`h-5 w-5 ${collapsed ? "" : "mr-3"}`}
              />
              {!collapsed && "Dashboard"}
            </Button>
          </Link>

          {/* Categories - Direct Display (No Wrapper) */}
          {!collapsed && (
            <div className="space-y-1">
              {/* Categories List */}
              {categories.map((category) => {
                const isCategoryActive = pathname.startsWith(`/${category.id}`);

                return (
                  <div key={category.id} className="space-y-1">
                    {/* Category Header */}
                    <div className="flex items-center justify-between group px-1 py-0.5 rounded-lg hover:bg-accent -mx-1">
                      <button
                        onClick={() => toggleExpanded(category.id)}
                        className={`flex-1 flex items-center text-left text-sm ${
                          isCategoryActive
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {expandedItems.has(category.id) ? (
                          <ChevronDown className="h-4 w-4 mr-2 flex-shrink-0" />
                        ) : (
                          <ChevronRight className="h-4 w-4 mr-2 flex-shrink-0" />
                        )}
                        {expandedItems.has(category.id) ? (
                          <FolderOpen className="h-4 w-4 mr-2 flex-shrink-0" />
                        ) : (
                          <Folder className="h-4 w-4 mr-2 flex-shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <span
                            className={`text-sm font-medium block truncate ${
                              isCategoryActive ? "" : "text-foreground"
                            }`}
                          >
                            {category.name}
                          </span>
                        </div>
                      </button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={(e) => e.stopPropagation()}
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
                                  handleEditCategory(category);
                                }}
                                className="text-foreground hover:bg-accent cursor-pointer"
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Category
                              </DropdownMenuItem>
                            </DialogTrigger>
                            <DialogContent className="bg-card border-border">
                              <DialogHeader>
                                <DialogTitle className="text-foreground">
                                  Edit Category
                                </DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label
                                    htmlFor="edit-category-name"
                                    className="text-muted-foreground"
                                  >
                                    Category Name
                                  </Label>
                                  <Input
                                    id="edit-category-name"
                                    value={editCategoryName}
                                    onChange={(e) =>
                                      setEditCategoryName(e.target.value)
                                    }
                                    className="bg-background border-input text-foreground"
                                    placeholder="Enter category name"
                                  />
                                </div>
                                <div>
                                  <Label
                                    htmlFor="edit-category-description"
                                    className="text-muted-foreground"
                                  >
                                    Description (Optional)
                                  </Label>
                                  <Textarea
                                    id="edit-category-description"
                                    value={editCategoryDescription}
                                    onChange={(e) =>
                                      setEditCategoryDescription(e.target.value)
                                    }
                                    className="bg-background border-input text-foreground"
                                    placeholder="Enter category description"
                                  />
                                </div>
                                <Button
                                  onClick={handleUpdateCategory}
                                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                  Update Category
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
                                Delete Category
                              </DropdownMenuItem>
                            </DialogTrigger>
                            <DialogContent className="bg-card border-border">
                              <DialogHeader>
                                <DialogTitle className="text-foreground">
                                  Delete Category
                                </DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <p className="text-muted-foreground">
                                  Are you sure you want to delete "
                                  {category.name}
                                  "? This action cannot be undone.
                                </p>
                                <div className="flex space-x-2">
                                  <Button
                                    onClick={() =>
                                      handleDeleteCategory(category.id)
                                    }
                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                                  >
                                    Delete Category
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

                    {/* Fixed Menu Items + Affiliate*/}
                    {expandedItems.has(category.id) && (
                      <div className="ml-6 space-y-1">
                        {/* Menu Items */}
                        {/* Menu Items */}
                        {MENU_ITEMS.map((item) => {
                          const isMenuItemActive = pathname.startsWith(
                            `/${category.id}/${item.id}`
                          );

                          return (
                            <Link
                              key={item.id}
                              href={`/${category.id}/${item.id}`}
                            >
                              <Button
                                variant="ghost"
                                className={`w-full justify-start text-left text-sm pl-8 ${
                                  isMenuItemActive
                                    ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600 dark:border-blue-400"
                                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                                }`}
                              >
                                <item.icon
                                  className={`h-4 w-4 mr-2 ${
                                    isMenuItemActive
                                      ? "text-blue-600 dark:text-blue-400"
                                      : item.color
                                  }`}
                                />
                                {item.label}
                              </Button>
                            </Link>
                          );
                        })}

                        {/* Affiliate (Expandable) */}
                        <div className="space-y-1">
                          <div
                            className={`flex items-center space-x-2 p-2 rounded-lg hover:bg-accent group ${
                              pathname.includes("/affiliate/") &&
                              pathname.startsWith(`/${category.id}/`)
                                ? "text-blue-600 dark:text-blue-400"
                                : ""
                            }`}
                          >
                            <Button
                              variant="ghost"
                              size="sm"
                              className={`p-0 h-auto hover:text-foreground ${
                                pathname.includes("/affiliate/") &&
                                pathname.startsWith(`/${category.id}/`)
                                  ? "text-blue-600 dark:text-blue-400"
                                  : "text-muted-foreground"
                              }`}
                              onClick={() =>
                                toggleExpanded(`${category.id}-affiliate`)
                              }
                            >
                              {expandedItems.has(`${category.id}-affiliate`) ? (
                                <ChevronDown className="h-4 w-4" />
                              ) : (
                                <ChevronRight className="h-4 w-4" />
                              )}
                            </Button>
                            <Users
                              className={`h-4 w-4 ${
                                pathname.includes("/affiliate/") &&
                                pathname.startsWith(`/${category.id}/`)
                                  ? "text-blue-600 dark:text-blue-400"
                                  : "text-blue-500"
                              }`}
                            />
                            <span
                              className={`flex-1 text-sm ${
                                pathname.includes("/affiliate/") &&
                                pathname.startsWith(`/${category.id}/`)
                                  ? "text-blue-600 dark:text-blue-400 font-medium"
                                  : "text-muted-foreground"
                              }`}
                            >
                              Affiliate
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
                                        setAddingToCategory(category.id);
                                      }}
                                      className="text-foreground hover:bg-accent cursor-pointer"
                                    >
                                      <Plus className="h-4 w-4 mr-2" />
                                      Add Affiliate
                                    </DropdownMenuItem>
                                  </DialogTrigger>
                                  <DialogContent className="bg-card border-border">
                                    <DialogHeader>
                                      <DialogTitle className="text-foreground">
                                        Add Affiliate to {category.name}
                                      </DialogTitle>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                      <div>
                                        <Label
                                          htmlFor="affiliate-name"
                                          className="text-muted-foreground"
                                        >
                                          Affiliate Name
                                        </Label>
                                        <Input
                                          id="affiliate-name"
                                          value={newAffiliateName}
                                          onChange={(e) =>
                                            setNewAffiliateName(e.target.value)
                                          }
                                          className="bg-background border-input text-foreground"
                                          placeholder="Enter affiliate name"
                                        />
                                      </div>
                                      <div>
                                        <Label
                                          htmlFor="affiliate-description"
                                          className="text-muted-foreground"
                                        >
                                          Description (Optional)
                                        </Label>
                                        <Textarea
                                          id="affiliate-description"
                                          value={newAffiliateDescription}
                                          onChange={(e) =>
                                            setNewAffiliateDescription(
                                              e.target.value
                                            )
                                          }
                                          className="bg-background border-input text-foreground"
                                          placeholder="Enter affiliate description"
                                        />
                                      </div>
                                      <Button
                                        onClick={handleAddAffiliate}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                      >
                                        Add Affiliate
                                      </Button>
                                    </div>
                                  </DialogContent>
                                </Dialog>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>

                          {/* Nested Affiliate Items */}
                          {expandedItems.has(`${category.id}-affiliate`) && (
                            <div className="ml-6 space-y-1">
                              {category.affiliates.length === 0 ? (
                                <p className="text-xs text-muted-foreground p-2">
                                  No affiliates yet
                                </p>
                              ) : (
                                category.affiliates.map((affiliate) => {
                                  const isAffiliateActive = pathname.includes(
                                    `/affiliate/${affiliate.id}`
                                  );
                                  return (
                                    <Link
                                      key={affiliate.id}
                                      href={`/${category.id}/affiliate/${affiliate.id}`}
                                      className="block"
                                    >
                                      <div
                                        className={`flex items-center space-x-2 p-2 rounded-lg hover:bg-accent group cursor-pointer ${
                                          isAffiliateActive
                                            ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600 dark:border-blue-400"
                                            : ""
                                        }`}
                                      >
                                        <Users
                                          className={`h-3 w-3 ${
                                            isAffiliateActive
                                              ? "text-blue-600 dark:text-blue-400"
                                              : "text-pink-400"
                                          }`}
                                        />
                                        <span
                                          className={`flex-1 text-sm truncate ${
                                            isAffiliateActive
                                              ? "text-blue-600 dark:text-blue-400 font-medium"
                                              : "text-muted-foreground hover:text-foreground"
                                          }`}
                                        >
                                          {affiliate.name}
                                        </span>
                                        <DropdownMenu>
                                          <DropdownMenuTrigger asChild>
                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              className="p-1 h-auto text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100"
                                              onClick={(e) =>
                                                e.preventDefault()
                                              }
                                            >
                                              <MoreHorizontal className="h-3 w-3" />
                                            </Button>
                                          </DropdownMenuTrigger>
                                          <DropdownMenuContent className="bg-card border-border">
                                            <Dialog>
                                              <DialogTrigger asChild>
                                                <DropdownMenuItem
                                                  onSelect={(e) => {
                                                    e.preventDefault();
                                                    handleEditAffiliate(
                                                      category,
                                                      affiliate
                                                    );
                                                  }}
                                                  className="text-foreground hover:bg-accent cursor-pointer"
                                                >
                                                  <Edit className="h-4 w-4 mr-2" />
                                                  Edit Affiliate
                                                </DropdownMenuItem>
                                              </DialogTrigger>
                                              <DialogContent className="bg-card border-border">
                                                <DialogHeader>
                                                  <DialogTitle className="text-foreground">
                                                    Edit Affiliate
                                                  </DialogTitle>
                                                </DialogHeader>
                                                <div className="space-y-4">
                                                  <div>
                                                    <Label
                                                      htmlFor="edit-affiliate-name"
                                                      className="text-muted-foreground"
                                                    >
                                                      Affiliate Name
                                                    </Label>
                                                    <Input
                                                      id="edit-affiliate-name"
                                                      value={editAffiliateName}
                                                      onChange={(e) =>
                                                        setEditAffiliateName(
                                                          e.target.value
                                                        )
                                                      }
                                                      className="bg-background border-input text-foreground"
                                                      placeholder="Enter affiliate name"
                                                    />
                                                  </div>
                                                  <div>
                                                    <Label
                                                      htmlFor="edit-affiliate-description"
                                                      className="text-muted-foreground"
                                                    >
                                                      Description (Optional)
                                                    </Label>
                                                    <Textarea
                                                      id="edit-affiliate-description"
                                                      value={
                                                        editAffiliateDescription
                                                      }
                                                      onChange={(e) =>
                                                        setEditAffiliateDescription(
                                                          e.target.value
                                                        )
                                                      }
                                                      className="bg-background border-input text-foreground"
                                                      placeholder="Enter affiliate description"
                                                    />
                                                  </div>
                                                  <Button
                                                    onClick={
                                                      handleUpdateAffiliate
                                                    }
                                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                                  >
                                                    Update Affiliate
                                                  </Button>
                                                </div>
                                              </DialogContent>
                                            </Dialog>

                                            <Dialog>
                                              <DialogTrigger asChild>
                                                <DropdownMenuItem
                                                  onSelect={(e) =>
                                                    e.preventDefault()
                                                  }
                                                  className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer"
                                                >
                                                  <Trash2 className="h-4 w-4 mr-2" />
                                                  Delete Affiliate
                                                </DropdownMenuItem>
                                              </DialogTrigger>
                                              <DialogContent className="bg-card border-border">
                                                <DialogHeader>
                                                  <DialogTitle className="text-foreground">
                                                    Delete Affiliate
                                                  </DialogTitle>
                                                </DialogHeader>
                                                <div className="space-y-4">
                                                  <p className="text-muted-foreground">
                                                    Are you sure you want to
                                                    delete "{affiliate.name}"?
                                                    This action cannot be
                                                    undone.
                                                  </p>
                                                  <div className="flex space-x-2">
                                                    <Button
                                                      onClick={() =>
                                                        handleDeleteAffiliate(
                                                          category.id,
                                                          affiliate.id
                                                        )
                                                      }
                                                      className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                                                    >
                                                      Delete Affiliate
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
                                    </Link>
                                  );
                                })
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </nav>
      </div>

      {/* Management Section - Sticky */}
      <div className="border-t border-border bg-card">
        <div className="p-4">
          {!collapsed && (
            <div className="flex items-center justify-between mb-3">
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">
                Manage
              </p>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </div>
          )}

          <div className="space-y-1">
            {/* Categories Management */}
            <Link href="/management/categories">
              <Button
                variant="ghost"
                size="sm"
                className={`w-full justify-start ${
                  pathname.startsWith("/management/categories")
                    ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600 dark:border-blue-400"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                } ${collapsed ? "px-2" : "px-3"}`}
              >
                <Folder
                  className={`h-4 w-4 ${
                    pathname.startsWith("/management/categories")
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-blue-500"
                  } ${collapsed ? "" : "mr-3"}`}
                />
                {!collapsed && <span>Categories</span>}
              </Button>
            </Link>

            {/* Contents Management */}
            <Link href="/management/contents">
              <Button
                variant="ghost"
                size="sm"
                className={`w-full justify-start ${
                  pathname.startsWith("/management/contents")
                    ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600 dark:border-blue-400"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                } ${collapsed ? "px-2" : "px-3"}`}
              >
                <FileText
                  className={`h-4 w-4 ${
                    pathname.startsWith("/management/contents")
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-purple-500"
                  } ${collapsed ? "" : "mr-3"}`}
                />
                {!collapsed && <span>Contents</span>}
              </Button>
            </Link>

            {/* Profiles Management */}
            <Link href="/management/profiles">
              <Button
                variant="ghost"
                size="sm"
                className={`w-full justify-start ${
                  pathname.startsWith("/management/profiles")
                    ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600 dark:border-blue-400"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                } ${collapsed ? "px-2" : "px-3"}`}
              >
                <User
                  className={`h-4 w-4 ${
                    pathname.startsWith("/management/profiles")
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-green-500"
                  } ${collapsed ? "" : "mr-3"}`}
                />
                {!collapsed && <span>Profiles</span>}
              </Button>
            </Link>

            {/* Affiliates Management */}
            <Link href="/management/affiliates">
              <Button
                variant="ghost"
                size="sm"
                className={`w-full justify-start ${
                  pathname.startsWith("/management/affiliates")
                    ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600 dark:border-blue-400"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                } ${collapsed ? "px-2" : "px-3"}`}
              >
                <Users
                  className={`h-4 w-4 ${
                    pathname.startsWith("/management/affiliates")
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-pink-500"
                  } ${collapsed ? "" : "mr-3"}`}
                />
                {!collapsed && <span>Affiliates</span>}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3">
          <div className="rounded-full border border-white cursor-pointer  bg-gradient-to-r from-purple-500 to-pink-500 p-1 w-fit">
            <h3 className="text-white p-1">AD</h3>
          </div>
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
