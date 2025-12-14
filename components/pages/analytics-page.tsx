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
  Users,
  TrendingUp,
  AlertCircle,
  Hash,
  MessageSquare,
  MapPin,
  Calendar,
  Building,
  Wrench,
} from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function AnalyticsPage() {
  // Statistics data
  const stats = [
    {
      title: "Total Posts",
      value: "8.0M",
      subtitle: "Posts Collected",
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "New Posts",
      value: "116.2K",
      subtitle: "Last 7 Days",
      color: "from-green-500 to-green-600",
    },
    {
      title: "Total Profiles",
      value: "7.6K",
      subtitle: "Unique Profiles",
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Alert Rate",
      value: "11.3K",
      subtitle: "Flagged Content",
      color: "from-red-500 to-red-600",
    },
  ];

  // Treemap for topic distribution
  const treemapOptions = {
    chart: {
      type: "treemap" as const,
      height: 350,
      toolbar: { show: false },
      background: "transparent",
    },
    colors: ["#10B981", "#059669", "#047857", "#065F46"],
    plotOptions: {
      treemap: {
        distributed: true,
        enableShades: false,
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: "14px",
        fontWeight: 600,
        colors: ["#FFFFFF"],
      },
      formatter: (text: string, opts: any) => {
        return [text, opts.value];
      },
    },
    legend: {
      show: false,
    },
  };

  const treemapSeries = [
    {
      data: [
        { x: "Politik & Pemerintah", y: 180 },
        { x: "Ujaran Kebencian", y: 102 },
        { x: "Hukum & Keadilan", y: 65 },
        { x: "Terorisme", y: 45 },
      ],
    },
  ];

  // Platform distribution donut
  const platformOptions = {
    chart: {
      type: "donut" as const,
      height: 300,
      background: "transparent",
    },
    colors: ["#3B82F6", "#EF4444", "#06B6D4", "#10B981"],
    labels: ["Facebook", "Twitter", "YouTube", "Instagram"],
    legend: {
      show: false,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "75%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total Posts",
              fontSize: "14px",
              fontWeight: 600,
              color: "#64748B",
              formatter: () => "321",
            },
          },
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
  };

  const platformSeries = [45, 30, 15, 10];

  // Sentiment analysis donut
  const sentimentOptions = {
    chart: {
      type: "donut" as const,
      height: 300,
      background: "transparent",
    },
    colors: ["#3B82F6", "#10B981", "#EF4444"],
    labels: ["Neutral", "Positive", "Negative"],
    legend: {
      show: false,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "75%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total",
              fontSize: "14px",
              fontWeight: 600,
              color: "#64748B",
            },
          },
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
  };

  const sentimentSeries = [55, 30, 15];

  // Activity timeline
  const timelineOptions = {
    chart: {
      type: "line" as const,
      height: 300,
      toolbar: { show: false },
      background: "transparent",
    },
    colors: ["#10B981", "#3B82F6", "#F59E0B", "#EF4444"],
    stroke: { curve: "smooth" as const, width: 2 },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
      labels: {
        style: {
          fontSize: "11px",
          colors: "#64748B",
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: "11px",
          colors: "#64748B",
        },
      },
    },
    legend: {
      position: "top" as const,
      horizontalAlign: "right" as const,
      labels: {
        colors: "#64748B",
      },
      fontSize: "11px",
    },
    grid: {
      strokeDashArray: 3,
      borderColor: "#E2E8F0",
    },
  };

  const timelineSeries = [
    { name: "Twitter", data: [30, 40, 35, 50, 49, 60, 70, 65] },
    { name: "Facebook", data: [23, 32, 28, 42, 39, 48, 55, 50] },
    { name: "YouTube", data: [15, 22, 18, 28, 25, 32, 38, 35] },
    { name: "Instagram", data: [10, 15, 12, 18, 16, 20, 25, 22] },
  ];

  // Top content posters
  const topPosters = [
    { name: "Presiden Setjuwan(IG)", posts: "2.1M" },
    { name: "PRABOWO SUBIANTO DJOJOHADIKUSUMO", posts: "60.3K" },
    { name: "TOEHA EFFENDI", posts: "52.7K" },
    { name: "EKO SANJAYA", posts: "29.3K" },
    { name: "FAJAR HARTANTO", posts: "27.1K" },
  ];

  // Content themes
  const contentThemes = [
    { theme: "Pidato Whatsapp Dirundung", rating: "8.1M" },
    { theme: "Politik & Pemerintah", rating: "95.7M" },
    { theme: "Hukum & Keadilan", rating: "530.7K" },
    { theme: "Ekonomi", rating: "472.1K" },
    { theme: "HAM & Diskusi", rating: "375.1K" },
  ];

  // Cluster rankings
  const clusterRankings = [
    { name: "Sosial Justice Warrior (SJW)", count: "2.7M" },
    { name: "Kritik Bersama", count: "168.4K" },
    { name: "Diskusi", count: "5.2K" },
    { name: "Politik", count: "980" },
    { name: "Film", count: "690" },
  ];

  // Mock data for enhanced analytics (migrated from AnalyticsTab)
  const topEntities = {
    persons: [
      { name: "John Smith", mentions: 245, tags: ["@johnsmith", "#johnsmith"] },
      {
        name: "Sarah Johnson",
        mentions: 189,
        tags: ["@sarahjohnson", "#sarah"],
      },
      { name: "Mike Davis", mentions: 156, tags: ["@mikedavis", "#mike"] },
      { name: "Emily Chen", mentions: 134, tags: ["@emilychen", "#emily"] },
      { name: "David Wilson", mentions: 98, tags: ["@davidwilson", "#david"] },
    ],
    locations: [
      { name: "Washington DC", mentions: 312, tags: ["#washingtondc", "#dc"] },
      { name: "New York", mentions: 278, tags: ["#newyork", "#nyc"] },
      { name: "California", mentions: 234, tags: ["#california", "#ca"] },
      { name: "Texas", mentions: 198, tags: ["#texas", "#tx"] },
      { name: "Florida", mentions: 167, tags: ["#florida", "#fl"] },
    ],
    events: [
      {
        name: "Campaign Rally 2024",
        mentions: 456,
        tags: ["#rally2024", "#campaign"],
      },
      {
        name: "Town Hall Meeting",
        mentions: 389,
        tags: ["#townhall", "#meeting"],
      },
      { name: "Debate Night", mentions: 345, tags: ["#debate", "#politics"] },
      {
        name: "Fundraising Gala",
        mentions: 267,
        tags: ["#fundraising", "#gala"],
      },
      {
        name: "Community Event",
        mentions: 234,
        tags: ["#community", "#event"],
      },
    ],
    organizations: [
      { name: "Democratic Party", mentions: 567, tags: ["#democrats", "#dem"] },
      {
        name: "Campaign HQ",
        mentions: 445,
        tags: ["#campaignhq", "#headquarters"],
      },
      { name: "Local News", mentions: 334, tags: ["#localnews", "#news"] },
      {
        name: "City Council",
        mentions: 289,
        tags: ["#citycouncil", "#council"],
      },
      {
        name: "Chamber of Commerce",
        mentions: 223,
        tags: ["#chamber", "#commerce"],
      },
    ],
  };

  const emotionChartOptions = {
    chart: {
      type: "bar" as const,
      background: "transparent",
      toolbar: { show: false },
    },
    theme: { mode: "dark" as const },
    colors: ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#6b7280", "#ef4444"],
    plotOptions: {
      bar: { horizontal: false, columnWidth: "55%", borderRadius: 4 },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ["transparent"] },
    xaxis: {
      categories: ["Joy", "Trust", "Fear", "Surprise", "Sadness", "Anger"],
      labels: { style: { colors: "#64748B" } },
    },
    yaxis: { labels: { style: { colors: "#64748B" } } },
    grid: { borderColor: "#E2E8F0" },
  };

  const emotionChartSeries = [
    { name: "Percentage", data: [35, 28, 15, 12, 6, 4] },
  ];

  const hateSpeechChartOptions = {
    chart: { type: "donut" as const, background: "transparent" },
    theme: { mode: "dark" as const },
    colors: ["#10b981", "#f59e0b", "#f97316", "#ef4444"],
    labels: ["No Hate Speech", "Mild", "Moderate", "Severe"],
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            total: { show: true, label: "Total", color: "#64748B" },
          },
        },
      },
    },
    dataLabels: { enabled: false },
    legend: { position: "bottom" as const, labels: { colors: "#64748B" } },
  };

  const hateSpeechChartSeries = [85, 10, 4, 1];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Dashboard
        </h2>
        <p className="text-muted-foreground">
          Overview of your Deep Profiling Analytics activities
        </p>
      </div>

      {/* Section 1: Statistics & Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Stats Cards */}
        <div className="lg:col-span-3 space-y-4">
          {stats.map((stat, idx) => (
            <Card key={idx}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.subtitle}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Center: Treemap */}
        <div className="lg:col-span-5">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base">Pola Sosial Sentimen</CardTitle>
              <div className="flex gap-4 text-xs text-muted-foreground">
                <button className="hover:text-foreground">Value</button>
                <button className="hover:text-foreground">Latest</button>
                <button className="hover:text-foreground">Engagement</button>
              </div>
            </CardHeader>
            <CardContent>
              <Chart
                options={treemapOptions}
                series={treemapSeries}
                type="treemap"
                height={320}
              />
            </CardContent>
          </Card>
        </div>

        {/* Right: Platform Distribution */}
        <div className="lg:col-span-4">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base">
                Sebaran Konten Berdasarkan Excel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Chart
                options={platformOptions}
                series={platformSeries}
                type="donut"
                height={200}
              />
              <div className="mt-4 space-y-2">
                {["Facebook", "Twitter", "YouTube", "Instagram"].map(
                  (platform, idx) => (
                    <div key={platform} className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full`}
                        style={{
                          backgroundColor: [
                            "#3B82F6",
                            "#EF4444",
                            "#06B6D4",
                            "#10B981",
                          ][idx],
                        }}
                      />
                      <span className="text-sm text-muted-foreground flex-1">
                        {platform}
                      </span>
                      <span className="text-sm font-medium">
                        {platformSeries[idx]}%
                      </span>
                    </div>
                  )
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Section 2: Social Media Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sentiment Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Media Sosmed Sentimen</CardTitle>
          </CardHeader>
          <CardContent>
            <Chart
              options={sentimentOptions}
              series={sentimentSeries}
              type="donut"
              height={200}
            />
            <div className="mt-4 space-y-2">
              {["Neutral", "Positive", "Negative"].map((sentiment, idx) => (
                <div key={sentiment} className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full`}
                    style={{
                      backgroundColor: ["#3B82F6", "#10B981", "#EF4444"][idx],
                    }}
                  />
                  <span className="text-sm text-muted-foreground flex-1">
                    {sentiment}
                  </span>
                  <span className="text-sm font-medium">
                    {sentimentSeries[idx]}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activity Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Waktu Update Sosmed</CardTitle>
          </CardHeader>
          <CardContent>
            <Chart
              options={timelineOptions}
              series={timelineSeries}
              type="line"
              height={280}
            />
          </CardContent>
        </Card>
      </div>

      {/* New Section: Advanced Analytics (Migrated) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Emotion Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Emotion Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <Chart
              options={emotionChartOptions}
              series={emotionChartSeries}
              type="bar"
              height={300}
            />
          </CardContent>
        </Card>

        {/* Hate Speech Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Hate Speech Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <Chart
              options={hateSpeechChartOptions}
              series={hateSpeechChartSeries}
              type="donut"
              height={300}
            />
          </CardContent>
        </Card>
      </div>

      {/* Top Entities Section (Migrated) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Persons */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-base">
              <Users className="h-5 w-5 mr-2 text-blue-500" />
              Top Persons
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topEntities.persons.slice(0, 5).map((person, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-foreground">
                    {person.name}
                  </span>
                  <span className="text-blue-500 text-sm">
                    {person.mentions}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {person.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Locations */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-base">
              <MapPin className="h-5 w-5 mr-2 text-green-500" />
              Top Locations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topEntities.locations.slice(0, 5).map((location, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-foreground">
                    {location.name}
                  </span>
                  <span className="text-green-500 text-sm">
                    {location.mentions}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {location.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Events */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-base">
              <Calendar className="h-5 w-5 mr-2 text-purple-500" />
              Top Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topEntities.events.slice(0, 5).map((event, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-foreground">
                    {event.name}
                  </span>
                  <span className="text-purple-500 text-sm">
                    {event.mentions}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {event.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Section 3: Rankings & Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Content Posters */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">
                Content Poster Analysis
              </CardTitle>
              <div className="flex gap-2">
                <button className="text-xs px-2 py-1 rounded bg-muted hover:bg-muted/80">
                  Value
                </button>
                <button className="text-xs px-2 py-1 rounded hover:bg-muted">
                  Content
                </button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topPosters.map((poster, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2 rounded hover:bg-muted/50"
                >
                  <span className="text-sm font-medium text-muted-foreground w-6">
                    {idx + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground line-clamp-1">
                      {poster.name}
                    </p>
                  </div>
                  <span className="text-sm font-medium">{poster.posts}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Content Hashtags */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Hash className="h-4 w-4" />
              Content Hashtags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  title:
                    "Never say your views are changing politically even you upinow...",
                  author: "Post: Whatsapp",
                  engagement: "2.8M",
                  time: "3 Hrs Engagement",
                },
                {
                  title:
                    "Ade ujat bakat WA dengan kepala luput net? Mida ini...",
                  author: "Post: Whatsapp",
                  engagement: "2.6M",
                  time: "6 Hrs Engagement",
                },
                {
                  title:
                    "Tolosh, keratulan pull colite benlou, DMT (Dia tokin bolo...",
                  author: "Post: Whatsapp",
                  engagement: "876.1K",
                  time: "8 Hrs Engagement",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 border border-border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-bold">{item.engagement}</span>
                  </div>
                  <p className="text-sm text-foreground line-clamp-2 mb-2">
                    {item.title}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{item.author}</span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" />
                      {item.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Right Column: Themes & Clusters */}
        <div className="space-y-6">
          {/* Content Themes */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Top Themes</CardTitle>
                <div className="flex gap-2">
                  <button className="text-xs px-2 py-1 rounded bg-muted hover:bg-muted/80">
                    Value
                  </button>
                  <button className="text-xs px-2 py-1 rounded hover:bg-muted">
                    Content
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {contentThemes.map((theme, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-2 flex-1">
                      <span className="text-xs text-muted-foreground w-4">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-foreground line-clamp-1">
                        {theme.theme}
                      </span>
                    </div>
                    <span className="text-sm font-medium">{theme.rating}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cluster Rankings */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Cluster Rankings</CardTitle>
                <div className="flex gap-2">
                  <button className="text-xs px-2 py-1 rounded bg-muted hover:bg-muted/80">
                    Value
                  </button>
                  <button className="text-xs px-2 py-1 rounded hover:bg-muted">
                    Content
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {clusterRankings.map((cluster, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-2 flex-1">
                      <span className="text-xs text-muted-foreground w-4">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-foreground line-clamp-1">
                        {cluster.name}
                      </span>
                    </div>
                    <span className="text-sm font-medium">{cluster.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
