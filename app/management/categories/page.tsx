"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PaginationControl } from "@/components/ui/pagination-control";
import {
  Search,
  Plus,
  MoreVertical,
  Edit,
  Trash,
  Tag,
  Calendar,
  Users,
  Folder,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

// Types
interface Category {
  id: string;
  name: string;
  description: string;
  profileCount: number;
  lastUpdated: string;
}

// Mock Data
const INITIAL_CATEGORIES: Category[] = [
  {
    id: "1",
    name: "Attack President Prabowo",
    description: "Conducting attacks against President Prabowo",
    profileCount: 3085,
    lastUpdated: "28 Jun",
  },
  {
    id: "2",
    name: "Attack Dinda/SDC",
    description: "Conducting attacks against Dinda/SDC",
    profileCount: 1597,
    lastUpdated: "15 Jun",
  },
  {
    id: "3",
    name: "Recess Fund",
    description: "Monitoring recess funds",
    profileCount: 601,
    lastUpdated: "12 Oct",
  },
  {
    id: "4",
    name: "Editor-in-Chief",
    description: "Online Media Editor-in-Chief",
    profileCount: 231,
    lastUpdated: "18 Jun",
  },
  {
    id: "5",
    name: "Hate Speech",
    description: "Spreading hate speech",
    profileCount: 155,
    lastUpdated: "14 Jun",
  },
  {
    id: "6",
    name: "Attack Government",
    description: "Strong criticism against the government",
    profileCount: 108,
    lastUpdated: "22 Aug",
  },
  {
    id: "7",
    name: "Prosecutor's Office Buzzer",
    description: "Profiling results of Prosecutor's Office buzzers",
    profileCount: 106,
    lastUpdated: "19 Jun",
  },
  {
    id: "8",
    name: "Special Person",
    description: "Special Person Profiling Results",
    profileCount: 105,
    lastUpdated: "21 Jun",
  },
  {
    id: "9",
    name: "DEMO AUGUST 25",
    description: "Participants of the August 25 demo",
    profileCount: 87,
    lastUpdated: "25 Aug",
  },
  {
    id: "10",
    name: "Judge's Salary",
    description: "Attacking Prabowo using the Judge's Salary issue",
    profileCount: 70,
    lastUpdated: "15 Jun",
  },
  {
    id: "11",
    name: "One Piece Flag",
    description: "One Piece Flag Group",
    profileCount: 59,
    lastUpdated: "2 Aug",
  },
  {
    id: "12",
    name: "PINK GREEN DEMO",
    description: "Participants of the Pink Green demo",
    profileCount: 56,
    lastUpdated: "5 Sep",
  },
];

const ITEMS_PER_PAGE = 9;

export default function CategoriesManagementPage() {
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);

  // Form State
  const [formData, setFormData] = useState({ name: "", description: "" });

  // Filter Categories
  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredCategories.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentCategories = filteredCategories.slice(startIndex, endIndex);

  // Chart Options
  const newCategoriesOptions = {
    chart: {
      type: "area" as const,
      toolbar: { show: false },
      background: "transparent",
      sparkline: { enabled: true },
    },
    stroke: { curve: "smooth" as const, width: 2 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [50, 100, 100, 100],
      },
    },
    colors: ["#3b82f6"],
    tooltip: { theme: "dark" },
  };

  const newCategoriesSeries = [
    {
      name: "New Categories",
      data: [4, 3, 10, 9, 29, 19, 22, 9, 12, 7, 19, 5, 13, 9, 17, 2, 7, 5],
    },
  ];

  const topCategoriesOptions = {
    chart: {
      type: "bar" as const,
      toolbar: { show: false },
      background: "transparent",
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: true,
        barHeight: "50%",
      },
    },
    dataLabels: { enabled: false },
    colors: ["#3b82f6"],
    xaxis: {
      categories: categories
        .sort((a, b) => b.profileCount - a.profileCount)
        .slice(0, 5)
        .map((c) => c.name),
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: { colors: "#94a3b8", fontSize: "12px" },
        maxWidth: 100,
      },
    },
    grid: { show: false },
    tooltip: { theme: "dark" },
  };

  const topCategoriesSeries = [
    {
      name: "Profiles",
      data: categories
        .sort((a, b) => b.profileCount - a.profileCount)
        .slice(0, 5)
        .map((c) => c.profileCount),
    },
  ];

  // Handlers
  const handleCreate = () => {
    const newCategory: Category = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      description: formData.description,
      profileCount: 0,
      lastUpdated: "Just now",
    };
    setCategories([newCategory, ...categories]);
    setIsCreateDialogOpen(false);
    setFormData({ name: "", description: "" });
  };

  const handleEdit = () => {
    if (!currentCategory) return;
    const updatedCategories = categories.map((cat) =>
      cat.id === currentCategory.id
        ? { ...cat, name: formData.name, description: formData.description }
        : cat
    );
    setCategories(updatedCategories);
    setIsEditDialogOpen(false);
    setCurrentCategory(null);
    setFormData({ name: "", description: "" });
  };

  const handleDelete = (id: string) => {
    setCategories(categories.filter((cat) => cat.id !== id));
  };

  const openEditDialog = (category: Category) => {
    setCurrentCategory(category);
    setFormData({ name: category.name, description: category.description });
    setIsEditDialogOpen(true);
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <Folder className="h-8 w-8 text-blue-400" />
              Profile Categories
            </h2>
            <p className="text-muted-foreground">
              Manage and organize profile categories
            </p>
          </div>
          <Dialog
            open={isCreateDialogOpen}
            onOpenChange={setIsCreateDialogOpen}
          >
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Create Category
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Category</DialogTitle>
                <DialogDescription>
                  Add a new category to group profiles.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Category Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter category name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Enter category description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsCreateDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreate}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={!formData.name}
                >
                  Create Category
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content - 3 Columns */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9 bg-card border-border max-w-md focus-visible:ring-blue-500"
              />
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentCategories.map((category) => (
                <Card
                  key={category.id}
                  className="bg-card border-border hover:border-blue-500 transition-colors group cursor-pointer"
                >
                  <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-muted text-foreground flex items-center justify-center">
                        <Tag className="h-4 w-4 text-blue-400" />
                      </div>
                      <CardTitle className="text-base font-semibold line-clamp-1">
                        {category.name}
                      </CardTitle>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => openEditDialog(category)}
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-red-600 focus:text-red-600"
                          onClick={() => handleDelete(category.id)}
                        >
                          <Trash className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="line-clamp-2 min-h-[40px] mb-4">
                      {category.description}
                    </CardDescription>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 bg-blue-500/10 text-blue-500 px-2 py-1 rounded text-xs font-medium">
                          <Users className="h-3.5 w-3.5" />
                          {category.profileCount} profiles
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <Calendar className="h-3.5 w-3.5" />
                        {category.lastUpdated}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 0 && (
              <div className="flex items-center justify-between border-t border-border pt-4">
                <p className="text-sm text-muted-foreground">
                  Showing {startIndex + 1} to{" "}
                  {Math.min(endIndex, filteredCategories.length)} of{" "}
                  {filteredCategories.length} categories
                </p>
                <PaginationControl
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  className="w-auto mx-0 justify-end"
                />
              </div>
            )}
          </div>

          {/* Statistics Column - 1 Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* New Categories Chart */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  New Categories
                </CardTitle>
                <CardDescription>Last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-2">12</div>
                <div className="h-[100px]">
                  <Chart
                    options={newCategoriesOptions}
                    series={newCategoriesSeries}
                    type="area"
                    height="100%"
                    width="100%"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Top Categories Chart */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-blue-500" />
                  Top Categories
                </CardTitle>
                <CardDescription>By profile count</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <Chart
                    options={topCategoriesOptions}
                    series={topCategoriesSeries}
                    type="bar"
                    height="100%"
                    width="100%"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Category</DialogTitle>
              <DialogDescription>Modify category details.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Category Name</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleEdit}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
