"use client";

import { useState } from "react";
import {
  Upload,
  FileText,
  Download,
  Users,
  MapPin,
  Calendar,
  Building,
  Wrench,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import dynamic from "next/dynamic";
import type { Profile } from "../folder-viewer";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface AnalyticTabProps {
  profile: Profile;
}

// Mock data for enhanced analytics
const topEntities = {
  persons: [
    { name: "John Smith", mentions: 245, tags: ["@johnsmith", "#johnsmith"] },
    { name: "Sarah Johnson", mentions: 189, tags: ["@sarahjohnson", "#sarah"] },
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
    { name: "Community Event", mentions: 234, tags: ["#community", "#event"] },
  ],
  organizations: [
    { name: "Democratic Party", mentions: 567, tags: ["#democrats", "#dem"] },
    {
      name: "Campaign HQ",
      mentions: 445,
      tags: ["#campaignhq", "#headquarters"],
    },
    { name: "Local News", mentions: 334, tags: ["#localnews", "#news"] },
    { name: "City Council", mentions: 289, tags: ["#citycouncil", "#council"] },
    {
      name: "Chamber of Commerce",
      mentions: 223,
      tags: ["#chamber", "#commerce"],
    },
  ],
  facilities: [
    {
      name: "Convention Center",
      mentions: 234,
      tags: ["#convention", "#center"],
    },
    { name: "City Hall", mentions: 198, tags: ["#cityhall", "#hall"] },
    {
      name: "Community Center",
      mentions: 167,
      tags: ["#community", "#center"],
    },
    {
      name: "University Campus",
      mentions: 145,
      tags: ["#university", "#campus"],
    },
    { name: "Sports Arena", mentions: 123, tags: ["#arena", "#sports"] },
  ],
};

export function AnalyticsTab({ profile }: AnalyticTabProps) {
  const [notes, setNotes] = useState(
    "Enhanced analysis shows comprehensive social media monitoring with detailed entity recognition and sentiment tracking."
  );
  const [uploadedFiles, setUploadedFiles] = useState([
    {
      name: "detailed_sentiment_analysis.pdf",
      type: "PDF",
      date: "2024-01-20",
    },
    { name: "entity_recognition_data.csv", type: "CSV", date: "2024-01-19" },
    { name: "influence_metrics.xlsx", type: "Excel", date: "2024-01-18" },
  ]);
  const [timeRange, setTimeRange] = useState("7d");

  // Chart configurations
  const emotionChartOptions = {
    chart: {
      type: "bar" as const,
      background: "transparent",
      toolbar: {
        show: true,
        tools: {
          download: true,
          selection: false,
          zoom: false,
          zoomin: false,
          zoomout: false,
          pan: false,
          reset: false,
        },
      },
    },
    theme: {
      mode: "dark" as const,
    },
    colors: ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#6b7280", "#ef4444"],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "55%",
        borderRadius: 4,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: ["Joy", "Trust", "Fear", "Surprise", "Sadness", "Anger"],
      labels: {
        style: {
          colors: "#9ca3af",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#9ca3af",
        },
      },
    },
    fill: {
      opacity: 1,
    },
    tooltip: {
      theme: "dark",
      y: {
        formatter: (val: number) => val + "%",
      },
    },
    grid: {
      borderColor: "#374151",
    },
  };

  const emotionChartSeries = [
    {
      name: "Percentage",
      data: [35, 28, 15, 12, 6, 4],
    },
  ];

  const hateSpeechChartOptions = {
    chart: {
      type: "donut" as const,
      background: "transparent",
    },
    theme: {
      mode: "dark" as const,
    },
    colors: ["#10b981", "#f59e0b", "#f97316", "#ef4444"],
    labels: ["No Hate Speech", "Mild", "Moderate", "Severe"],
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total",
              color: "#9ca3af",
            },
          },
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val: number) => val.toFixed(1) + "%",
      style: {
        colors: ["#ffffff"],
      },
    },
    legend: {
      position: "bottom" as const,
      labels: {
        colors: "#9ca3af",
      },
    },
    tooltip: {
      theme: "dark",
      y: {
        formatter: (val: number) => val + "%",
      },
    },
  };

  const hateSpeechChartSeries = [85, 10, 4, 1];

  const keywordsChartOptions = {
    chart: {
      type: "pie" as const,
      background: "transparent",
    },
    theme: {
      mode: "dark" as const,
    },
    colors: ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#06b6d4"],
    labels: [
      "campaign",
      "politics",
      "election",
      "vote",
      "democracy",
      "community",
    ],
    plotOptions: {
      pie: {
        expandOnClick: true,
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val: number, opts: any) =>
        opts.w.config.labels[opts.seriesIndex] + ": " + val.toFixed(1) + "%",
      style: {
        colors: ["#ffffff"],
      },
    },
    legend: {
      position: "bottom" as const,
      labels: {
        colors: "#9ca3af",
      },
    },
    tooltip: {
      theme: "dark",
      y: {
        formatter: (val: number) => val + " mentions",
      },
    },
  };

  const keywordsChartSeries = [456, 389, 334, 278, 234, 198];

  const influenceChartOptions = {
    chart: {
      type: "line" as const,
      background: "transparent",
      toolbar: {
        show: true,
      },
    },
    theme: {
      mode: "dark" as const,
    },
    colors: ["#3b82f6", "#10b981"],
    stroke: {
      width: [0, 4],
      curve: "smooth" as const,
    },
    plotOptions: {
      bar: {
        columnWidth: "50%",
        borderRadius: 4,
      },
    },
    fill: {
      opacity: [0.85, 1],
    },
    labels: [
      "John Politician",
      "Sarah Activist",
      "Mike Journalist",
      "Emily Blogger",
      "David Analyst",
    ],
    markers: {
      size: 0,
    },
    xaxis: {
      type: "category" as const,
      labels: {
        style: {
          colors: "#9ca3af",
        },
      },
    },
    yaxis: [
      {
        title: {
          text: "Followers (K)",
          style: {
            color: "#9ca3af",
          },
        },
        labels: {
          style: {
            colors: "#9ca3af",
          },
        },
      },
      {
        opposite: true,
        title: {
          text: "Engagement Rate (%)",
          style: {
            color: "#9ca3af",
          },
        },
        labels: {
          style: {
            colors: "#9ca3af",
          },
        },
      },
    ],
    tooltip: {
      theme: "dark",
      shared: true,
      intersect: false,
      y: {
        formatter: (y: number) => {
          if (typeof y !== "undefined") {
            return y.toFixed(0);
          }
          return y;
        },
      },
    },
    grid: {
      borderColor: "#374151",
    },
  };

  const influenceChartSeries = [
    {
      name: "Followers (K)",
      type: "column",
      data: [125, 89, 67, 45, 34],
    },
    {
      name: "Engagement Rate (%)",
      type: "line",
      data: [8.5, 12.3, 6.8, 15.2, 9.7],
    },
  ];

  const authorsChartOptions = {
    chart: {
      type: "line" as const,
      background: "transparent",
      toolbar: {
        show: true,
      },
    },
    theme: {
      mode: "dark" as const,
    },
    colors: ["#f59e0b", "#8b5cf6"],
    stroke: {
      width: [0, 4],
      curve: "smooth" as const,
    },
    plotOptions: {
      bar: {
        columnWidth: "50%",
        borderRadius: 4,
      },
    },
    fill: {
      opacity: [0.85, 1],
    },
    labels: [
      "Political Reporter",
      "Campaign Manager",
      "Local Journalist",
      "Community Leader",
      "News Anchor",
    ],
    markers: {
      size: 0,
    },
    xaxis: {
      type: "category" as const,
      labels: {
        style: {
          colors: "#9ca3af",
        },
      },
    },
    yaxis: [
      {
        title: {
          text: "Posts",
          style: {
            color: "#9ca3af",
          },
        },
        labels: {
          style: {
            colors: "#9ca3af",
          },
        },
      },
      {
        opposite: true,
        title: {
          text: "Engagement Rate (%)",
          style: {
            color: "#9ca3af",
          },
        },
        labels: {
          style: {
            colors: "#9ca3af",
          },
        },
      },
    ],
    tooltip: {
      theme: "dark",
      shared: true,
      intersect: false,
    },
    grid: {
      borderColor: "#374151",
    },
  };

  const authorsChartSeries = [
    {
      name: "Posts",
      type: "column",
      data: [234, 189, 156, 134, 98],
    },
    {
      name: "Engagement Rate (%)",
      type: "line",
      data: [12.5, 18.3, 9.8, 14.2, 11.7],
    },
  ];

  const sentimentChartOptions = {
    chart: {
      type: "area" as const,
      background: "transparent",
      stacked: true,
      toolbar: {
        show: true,
      },
    },
    theme: {
      mode: "dark" as const,
    },
    colors: ["#10b981", "#ef4444"],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth" as const,
    },
    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 0.6,
        opacityTo: 0.8,
      },
    },
    legend: {
      position: "top" as const,
      horizontalAlign: "left" as const,
      labels: {
        colors: "#9ca3af",
      },
    },
    xaxis: {
      categories: [
        "2024-01-15",
        "2024-01-16",
        "2024-01-17",
        "2024-01-18",
        "2024-01-19",
        "2024-01-20",
      ],
      labels: {
        style: {
          colors: "#9ca3af",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#9ca3af",
        },
      },
    },
    tooltip: {
      theme: "dark",
      x: {
        format: "dd/MM/yy",
      },
    },
    grid: {
      borderColor: "#374151",
    },
  };

  const sentimentChartSeries = [
    {
      name: "Positive",
      data: [65, 72, 58, 69, 74, 67],
    },
    {
      name: "Negative",
      data: [35, 28, 42, 31, 26, 33],
    },
  ];

  const categoryChartOptions = {
    chart: {
      type: "bar" as const,
      background: "transparent",
      toolbar: {
        show: true,
      },
    },
    theme: {
      mode: "dark" as const,
    },
    colors: ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#06b6d4"],
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: [
        "Political",
        "Social",
        "Economic",
        "Environmental",
        "Healthcare",
        "Education",
      ],
      labels: {
        style: {
          colors: "#9ca3af",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#9ca3af",
        },
      },
    },
    tooltip: {
      theme: "dark",
      y: {
        formatter: (val: number) => val + " posts",
      },
    },
    grid: {
      borderColor: "#374151",
    },
  };

  const categoryChartSeries = [
    {
      name: "Posts",
      data: [456, 389, 334, 278, 234, 198],
    },
  ];

  const languageData = [
    { language: "English", value: 78, color: "#3b82f6" },
    { language: "Spanish", value: 12, color: "#10b981" },
    { language: "French", value: 6, color: "#8b5cf6" },
    { language: "German", value: 3, color: "#f59e0b" },
    { language: "Other", value: 1, color: "#6b7280" },
  ];

  const mediaShare = [
    { source: "CNN", shares: 456, type: "News" },
    { source: "Fox News", shares: 389, type: "News" },
    { source: "Local Tribune", shares: 334, type: "Newspaper" },
    { source: "Political Blog", shares: 278, type: "Blog" },
    { source: "Social Media", shares: 234, type: "Social" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
          <p className="text-muted-foreground">Enhanced Analytics Dashboard</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32 bg-accent dark:bg-slate-700 text-white border-slate-600 ">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-accent dark:bg-slate-700 text-white border-slate-600">
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Top Entities Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Persons */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2 text-blue-400" />
              Top Persons
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topEntities.persons.slice(0, 5).map((person, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300  text-sm font-medium">
                    {person.name}
                  </span>
                  <span className="text-blue-400 text-sm">
                    {person.mentions}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {person.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="bg-accent dark:bg-slate-700 text-slate-600 dark:text-slate-300  text-xs"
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
            <CardTitle className=" flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-green-400" />
              Top Locations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topEntities.locations.slice(0, 5).map((location, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300  text-sm font-medium">
                    {location.name}
                  </span>
                  <span className="text-green-400 text-sm">
                    {location.mentions}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {location.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="bg-accent dark:bg-slate-700 text-slate-600 dark:text-slate-300  text-xs"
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
            <CardTitle className=" flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-purple-400" />
              Top Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topEntities.events.slice(0, 5).map((event, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300  text-sm font-medium">
                    {event.name}
                  </span>
                  <span className="text-purple-400 text-sm">
                    {event.mentions}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {event.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="bg-accent dark:bg-slate-700 text-slate-600 dark:text-slate-300  text-xs"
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Organizations */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className=" flex items-center">
              <Building className="h-5 w-5 mr-2 text-orange-400" />
              Top Organizations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topEntities.organizations.slice(0, 5).map((org, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300  text-sm font-medium">
                    {org.name}
                  </span>
                  <span className="text-orange-400 text-sm">
                    {org.mentions}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {org.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="bg-accent dark:bg-slate-700 text-slate-600 dark:text-slate-300  text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Facilities */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className=" flex items-center">
              <Wrench className="h-5 w-5 mr-2 text-red-400" />
              Top Facilities
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topEntities.facilities.slice(0, 5).map((facility, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300  text-sm font-medium">
                    {facility.name}
                  </span>
                  <span className="text-red-400 text-sm">
                    {facility.mentions}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {facility.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="bg-accent dark:bg-slate-700 text-slate-600 dark:text-slate-300  text-xs"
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

      {/* Emotion, Hate Speech, and Language Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="">Emotion Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <Chart
                options={emotionChartOptions}
                series={emotionChartSeries}
                type="bar"
                height="100%"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="">Hate Speech Detection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <Chart
                options={hateSpeechChartOptions}
                series={hateSpeechChartSeries}
                type="donut"
                height="100%"
              />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="">Top Keywords</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <Chart
                options={keywordsChartOptions}
                series={keywordsChartSeries}
                type="pie"
                height="100%"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Keywords and Influence Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="">Top Authors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <Chart
                options={authorsChartOptions}
                series={authorsChartSeries}
                type="line"
                height="100%"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="">Top Influencers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <Chart
                options={influenceChartOptions}
                series={influenceChartSeries}
                type="line"
                height="100%"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Authors and Media Share */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="">Language Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {languageData.map((lang, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-300  text-sm">
                      {lang.language}
                    </span>
                    <span className=" font-semibold">{lang.value}%</span>
                  </div>
                  <Progress value={lang.value} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="">Media Share Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mediaShare.map((media, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-accent dark:bg-slate-700 rounded-lg"
                >
                  <div>
                    <p className=" font-medium">{media.source}</p>
                    <Badge
                      variant="secondary"
                      className="bg-slate-600 text-slate-600 dark:text-slate-300  text-xs"
                    >
                      {media.type}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className=" font-semibold">{media.shares}</p>
                    <p className="text-slate-400 text-xs">shares</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sentiment and Category Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="">Sentiment Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <Chart
                options={sentimentChartOptions}
                series={sentimentChartSeries}
                type="area"
                height="100%"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="">Posts by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <Chart
                options={categoryChartOptions}
                series={categoryChartSeries}
                type="bar"
                height="100%"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Manual Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="">Manual Analysis Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="bg-accent dark:bg-slate-700 border-slate-600  min-h-32"
            placeholder="Add your detailed analysis notes here..."
          />
          <Button className="mt-3 bg-blue-600 hover:bg-blue-700">
            Save Notes
          </Button>
        </CardContent>
      </Card>

      {/* File Upload */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="">Analysis Files</CardTitle>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              <Upload className="h-4 w-4 mr-2" />
              Upload File
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-accent dark:bg-slate-700 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className=" text-sm font-medium">{file.name}</p>
                    <p className="text-slate-400 text-xs">
                      {file.type} • {file.date}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-400 hover:"
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
