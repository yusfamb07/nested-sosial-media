"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  FolderOpen,
  Users,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function Dashboard() {
  const stats = [
    {
      title: "Active Cases",
      value: "24",
      description: "Currently monitoring",
      icon: FolderOpen,
      trend: "+12%",
      trendUp: true,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Content Collected",
      value: "1,847",
      description: "Posts and media",
      icon: FileText,
      trend: "+23%",
      trendUp: true,
      color: "from-green-500 to-green-600",
    },
    {
      title: "Profiles Tracked",
      value: "156",
      description: "Social media accounts",
      icon: Users,
      trend: "+8%",
      trendUp: true,
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Alerts Generated",
      value: "12",
      description: "Hate speech detected",
      icon: AlertTriangle,
      trend: "-5%",
      trendUp: false,
      color: "from-red-500 to-red-600",
    },
  ];

  // Chart configurations with modern styling
  const contentTrendOptions = {
    chart: {
      type: "area" as const,
      height: 350,
      toolbar: { show: false },
      sparkline: { enabled: false },
      background: "transparent",
    },
    colors: ["#3B82F6", "#10B981", "#F59E0B"],
    dataLabels: { enabled: false },
    stroke: { curve: "smooth" as const, width: 3 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 90, 100],
      },
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
      labels: {
        style: {
          fontSize: "12px",
          colors: "#64748B",
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: "12px",
          colors: "#64748B",
        },
      },
    },
    legend: {
      position: "top" as const,
      labels: {
        colors: "#64748B",
      },
    },
    grid: {
      strokeDashArray: 3,
      borderColor: "#E2E8F0",
    },
  };

  const contentTrendSeries = [
    { name: "Posts Collected", data: [120, 180, 250, 320, 280, 380, 420] },
    { name: "Comments", data: [80, 120, 180, 220, 200, 280, 320] },
    { name: "Media Files", data: [40, 60, 80, 100, 90, 120, 140] },
  ];

  const platformDistributionOptions = {
    chart: {
      type: "donut" as const,
      height: 350,
      background: "transparent",
    },
    colors: ["#1DA1F2", "#E4405F", "#1877F2", "#000000"],
    labels: ["Twitter", "Instagram", "Facebook", "TikTok"],
    legend: {
      position: "bottom" as const,
      labels: {
        colors: "#64748B",
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total Posts",
              fontSize: "16px",
              fontWeight: 600,
              color: "#1E293B",
            },
          },
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val: number) => Math.round(val) + "%",
      style: {
        colors: ["#FFFFFF"],
      },
    },
  };

  const platformDistributionSeries = [35, 28, 22, 15];

  const sentimentAnalysisOptions = {
    chart: {
      type: "bar" as const,
      height: 300,
      toolbar: { show: false },
      background: "transparent",
    },
    colors: ["#10B981", "#F59E0B", "#EF4444"],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "55%",
        borderRadius: 4,
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: ["Positive", "Neutral", "Negative"],
      labels: {
        style: {
          fontSize: "12px",
          colors: "#64748B",
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: "12px",
          colors: "#64748B",
        },
      },
    },
    grid: {
      strokeDashArray: 3,
      borderColor: "#E2E8F0",
    },
  };

  const sentimentAnalysisSeries = [
    {
      name: "Posts",
      data: [650, 890, 307],
    },
  ];

  const engagementTrendOptions = {
    chart: {
      type: "line" as const,
      height: 300,
      toolbar: { show: false },
      background: "transparent",
    },
    colors: ["#8B5CF6", "#06B6D4"],
    stroke: { curve: "smooth" as const, width: 3 },
    xaxis: {
      categories: ["Week 1", "Week 2", "Week 3", "Week 4"],
      labels: {
        style: {
          fontSize: "12px",
          colors: "#64748B",
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: "12px",
          colors: "#64748B",
        },
      },
    },
    legend: {
      position: "top" as const,
      labels: {
        colors: "#64748B",
      },
    },
    grid: {
      strokeDashArray: 3,
      borderColor: "#E2E8F0",
    },
  };

  const engagementTrendSeries = [
    { name: "Likes", data: [12000, 15000, 18000, 22000] },
    { name: "Comments", data: [3000, 4200, 5100, 6800] },
  ];

  const recentActivity = [
    {
      id: 1,
      type: "New Case",
      title: "Political Campaign Monitoring",
      time: "2 hours ago",
      status: "active",
    },
    {
      id: 2,
      type: "Content Alert",
      title: "Hate speech detected in comments",
      time: "4 hours ago",
      status: "warning",
    },
    {
      id: 3,
      type: "Analysis Complete",
      title: "NER analysis finished for Case #23",
      time: "6 hours ago",
      status: "success",
    },
    {
      id: 4,
      type: "New Profile",
      title: "Instagram account added to monitoring",
      time: "1 day ago",
      status: "info",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Dashboard
        </h2>
        <p className="text-muted-foreground">
          Overview of your social media monitoring activities
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color}`}>
                <stat.icon className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {stat.value}
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                {stat.description}
              </p>
              <div className="flex items-center">
                {stat.trendUp ? (
                  <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
                )}
                <span
                  className={`text-xs font-medium ${
                    stat.trendUp ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {stat.trend}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Content Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">
              Content Collection Trend
            </CardTitle>
            <CardDescription>
              Monthly overview of collected social media content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Chart
              options={contentTrendOptions}
              series={contentTrendSeries}
              type="area"
              height={350}
            />
          </CardContent>
        </Card>

        {/* Platform Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">
              Platform Distribution
            </CardTitle>
            <CardDescription>
              Content distribution across social media platforms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Chart
              options={platformDistributionOptions}
              series={platformDistributionSeries}
              type="donut"
              height={350}
            />
          </CardContent>
        </Card>

        {/* Sentiment Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">
              Sentiment Analysis
            </CardTitle>
            <CardDescription>
              Overall sentiment of collected content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Chart
              options={sentimentAnalysisOptions}
              series={sentimentAnalysisSeries}
              type="bar"
              height={300}
            />
          </CardContent>
        </Card>

        {/* Engagement Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Engagement Trends</CardTitle>
            <CardDescription>Weekly engagement metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <Chart
              options={engagementTrendOptions}
              series={engagementTrendSeries}
              type="line"
              height={300}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid-12 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Recent Activity</CardTitle>
            <CardDescription>
              Latest updates from monitoring activities
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <Badge
                      variant={
                        activity.status === "warning"
                          ? "destructive"
                          : activity.status === "success"
                          ? "default"
                          : activity.status === "info"
                          ? "secondary"
                          : "outline"
                      }
                      className="text-xs"
                    >
                      {activity.type}
                    </Badge>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {activity.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
