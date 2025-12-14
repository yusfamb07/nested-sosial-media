"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Calendar } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import ApexCharts
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function Dashboard() {
  // Statistics data
  const stats = [
    {
      title: "Total Profiling",
      value: "4038",
      subtitle: "Data",
      icon: BarChart3,
      color: "text-blue-500",
    },
    {
      title: "Last 7 Days",
      value: "334",
      subtitle: "Data",
      icon: TrendingUp,
      color: "text-green-500",
    },
    {
      title: "Today",
      value: "0",
      subtitle: "Data",
      icon: Calendar,
      color: "text-purple-500",
    },
  ];

  // Distributed Lists data
  const distributedLists = [
    { name: "Dataset (26-45)", count: 1683, percentage: 41 },
    { name: "Lansia (+65)", count: 743, percentage: 18 },
    { name: "Remaja (13-25)", count: 1302, percentage: 32 },
    { name: "Tidak diketahui", count: 268, percentage: 6 },
  ];

  // Platform distribution donut chart
  const platformOptions = {
    chart: { type: "donut" as const, height: 300, background: "transparent" },
    colors: ["#EC4899", "#3B82F6", "#8B5CF6", "#10B981", "#06B6D4", "#6366F1"],
    labels: [
      "Unknown",
      "LinkedIn",
      "Instagram",
      "Twitter",
      "Facebook",
      "TikTok",
    ],
    legend: {
      position: "bottom" as const,
      labels: { colors: "#9CA3AF" },
    },
    dataLabels: { enabled: false },
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total",
              color: "#9CA3AF",
            },
          },
        },
      },
    },
  };

  const platformSeries = [438, 123, 867, 1210, 843, 267];

  // Profiling by month line chart
  const monthOptions = {
    chart: {
      type: "line" as const,
      height: 250,
      background: "transparent",
      toolbar: { show: false },
    },
    colors: ["#A855F7"],
    stroke: { curve: "smooth" as const, width: 3 },
    xaxis: {
      categories: [
        "Oct 1",
        "Oct 2",
        "Oct 3",
        "Oct 4",
        "Oct 5",
        "Oct 6",
        "Oct 7",
        "Oct 8",
        "Oct 9",
        "Oct 10",
      ],
      labels: { style: { colors: "#9CA3AF" } },
    },
    yaxis: { labels: { style: { colors: "#9CA3AF" } } },
    grid: { borderColor: "#374151" },
    tooltip: { theme: "dark" },
  };

  const monthSeries = [
    { name: "Profiling", data: [30, 35, 28, 42, 38, 50, 35, 28, 45, 65] },
  ];

  // Profiling by affiliation bar chart
  const affiliationOptions = {
    chart: {
      type: "bar" as const,
      height: 250,
      background: "transparent",
      toolbar: { show: false },
    },
    colors: ["#10B981"],
    plotOptions: {
      bar: { horizontal: false, columnWidth: "50%", borderRadius: 4 },
    },
    xaxis: {
      categories: [
        "Afiliasi 1",
        "Afiliasi 2",
        "Afiliasi 3",
        "Afiliasi 4",
        "Afiliasi 5",
      ],
      labels: { style: { colors: "#9CA3AF" }, rotate: -45 },
    },
    yaxis: { labels: { style: { colors: "#9CA3AF" } } },
    grid: { borderColor: "#374151" },
    tooltip: { theme: "dark" },
  };

  const affiliationSeries = [
    { name: "Count", data: [120, 340, 280, 450, 180] },
  ];

  // Distributed by category bar chart
  const categoryOptions = {
    chart: {
      type: "bar" as const,
      height: 250,
      background: "transparent",
      toolbar: { show: false },
    },
    colors: ["#3B82F6", "#8B5CF6", "#EC4899", "#10B981", "#F59E0B", "#06B6D4"],
    plotOptions: {
      bar: { horizontal: false, columnWidth: "60%", borderRadius: 4 },
    },
    xaxis: {
      categories: [
        "Cat 1",
        "Cat 2",
        "Cat 3",
        "Cat 4",
        "Cat 5",
        "Cat 6",
        "Cat 7",
        "Cat 8",
        "Cat 9",
        "Cat 10",
      ],
      labels: { style: { colors: "#9CA3AF" }, rotate: -45 },
    },
    yaxis: { labels: { style: { colors: "#9CA3AF" } } },
    grid: { borderColor: "#374151" },
    tooltip: { theme: "dark" },
  };

  const categorySeries = [
    { name: "Count", data: [85, 120, 95, 140, 160, 92, 180, 65, 75, 190] },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <BarChart3 className="h-8 w-8" />
          Statistics Overview
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-bold text-foreground mt-2">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {stat.subtitle}
                  </p>
                </div>
                <stat.icon className={`h-12 w-12 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distributed Lists */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Distributed Lists</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {distributedLists.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {item.name}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-foreground">
                      {item.count.toLocaleString()}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ({item.percentage}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Distributed by Platform */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              Distributed by Platform
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Chart
              options={platformOptions}
              series={platformSeries}
              type="donut"
              height={300}
            />
          </CardContent>
        </Card>

        {/* Profiling by This Month */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              Profiling by This Month
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Chart
              options={monthOptions}
              series={monthSeries}
              type="line"
              height={250}
            />
          </CardContent>
        </Card>

        {/* Profiling by Affiliation */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              Profiling by Affiliation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Chart
              options={affiliationOptions}
              series={affiliationSeries}
              type="bar"
              height={250}
            />
          </CardContent>
        </Card>
      </div>

      {/* Distributed by Category - Full Width */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">
            Distributed by Category
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Chart
            options={categoryOptions}
            series={categorySeries}
            type="bar"
            height={250}
          />
        </CardContent>
      </Card>
    </div>
  );
}
