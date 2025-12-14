import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  FileText,
  Activity,
  Eye,
  MessageCircle,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function AffiliateStatsSidebar() {
  const stats = [
    {
      label: "Total Affiliates",
      value: "21",
      icon: Users,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      label: "Total Content",
      value: "5.2K",
      icon: FileText,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      label: "Live Content",
      value: "4.9K",
      icon: CheckCircle2,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      label: "Takedown Rate",
      value: "5.1%",
      icon: XCircle,
      color: "text-red-500",
      bg: "bg-red-500/10",
    },
    {
      label: "Total Views",
      value: "32.1M",
      icon: Eye,
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
    },
    {
      label: "Total Engagement",
      value: "582.8K",
      icon: MessageCircle,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
  ];

  const platformDistribution = {
    series: [61.7, 1.0, 0.8, 0.7, 2.4],
    options: {
      chart: {
        type: "donut" as const,
        fontFamily: "inherit",
        background: "transparent",
      },
      labels: ["X", "Instagram", "Youtube", "Tiktok", "Onlinenews"],
      colors: ["#000000", "#E1306C", "#FF0000", "#000000", "#3b82f6"],
      plotOptions: {
        pie: {
          donut: {
            size: "75%",
            labels: {
              show: false,
            },
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        show: false,
      },
      stroke: {
        show: false,
      },
      tooltip: {
        theme: "dark",
      },
    },
  };

  const rankings = [
    { rank: 1, name: "Kompas.com", value: "162.1K", sub: "views" },
    { rank: 2, name: "Tukang Baso", value: "122.9K", sub: "views" },
    { rank: 3, name: "Eko Apan", value: "52.8K", sub: "views" },
  ];

  return (
    <div className="space-y-6">
      {/* Cluster Statistics */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            Cluster Statistics
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-accent/50 border border-border/50 space-y-2"
            >
              <div
                className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center`}
              >
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-lg font-bold text-foreground">
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Platform Distribution */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            Platform Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] flex items-center justify-center">
            <Chart
              options={platformDistribution.options}
              series={platformDistribution.series}
              type="donut"
              height={200}
            />
          </div>
          <div className="space-y-3 mt-4">
            {[
              { label: "Tiktok", value: "0.7%", icon: Users }, // Using generic icon for Tiktok if not available
              { label: "Youtube", value: "0.8%", icon: Users },
              { label: "Instagram", value: "1.0%", icon: Users },
              { label: "X", value: "61.7%", icon: Users },
              { label: "Onlinenews", value: "2.4%", icon: Users },
            ].map((platform, i) => (
              <div
                key={i}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2 text-muted-foreground">
                  {/* You can replace with specific icons if available */}
                  <span>{platform.label}</span>
                </div>
                <span className="font-medium text-foreground">
                  {platform.value}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Profile Rankings */}
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Users className="w-4 h-4" />
            Profile Rankings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {rankings.map((item) => (
            <div
              key={item.rank}
              className="flex items-center justify-between p-3 rounded-lg bg-accent/50"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-muted-foreground w-4">
                  #{item.rank}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {item.name}
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-foreground">
                  {item.value}
                </p>
                <p className="text-[10px] text-muted-foreground">{item.sub}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
