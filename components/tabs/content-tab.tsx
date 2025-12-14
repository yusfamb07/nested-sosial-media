"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { useState } from "react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Search,
  Filter,
  Calendar,
  MessageCircle,
  Heart,
  Share,
  ExternalLink,
  User,
  BarChart3,
  Users,
  TrendingUp,
  AlertTriangle,
  Twitter,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Video,
} from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface SelectedProfile {
  id: string;
  name: string;
  platform: string;
  username: string;
  caseId: string;
  subcaseId: string;
}

interface ContentTabProps {
  profile: SelectedProfile;
}

const mockPosts = [
  {
    id: "1",
    content:
      "Just launched our new campaign! Excited to share this journey with everyone. #NewBeginnings #Campaign2024",
    date: "2024-01-20",
    platform: "Twitter",
    likes: 245,
    comments: 32,
    shares: 18,
    url: "https://twitter.com/example/status/123",
  },
  {
    id: "2",
    content:
      "Behind the scenes of our latest photoshoot. The team worked incredibly hard to make this happen!",
    date: "2024-01-19",
    platform: "Instagram",
    likes: 1203,
    comments: 89,
    shares: 45,
    url: "https://instagram.com/p/example",
  },
  {
    id: "3",
    content:
      "Thank you to everyone who attended our community event yesterday. Your support means everything to us.",
    date: "2024-01-18",
    platform: "Facebook",
    likes: 567,
    comments: 124,
    shares: 78,
    url: "https://facebook.com/example/posts/123",
  },
];

export function ContentTab({ profile }: ContentTabProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [nameFilter, setNameFilter] = useState("all");
  const [viewMode, setViewMode] = useState("card");
  const [selectedPost, setSelectedPost] = useState<any>(null);

  // Sample biodata names for filter
  const biodataNames = [
    "John Doe",
    "Jane Smith",
    "Political News Daily",
    "@newsreporter",
    "Young Activist",
    "Media Reporter",
  ];

  const posts = [
    {
      id: 1,
      platform: "Twitter",
      author: "@johndoe",
      authorName: "John Doe",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      content:
        "Great discussion about the upcoming election. Democracy is important for our future! #Election2024 #Democracy",
      timestamp: "2024-01-22 14:30",
      likes: 245,
      comments: 32,
      shares: 18,
      sentiment: "positive",
      case: "Political Campaign 2024",
      image: null,
      analytics: {
        nerResults: [
          { entity: "election", type: "EVENT", confidence: 0.95, mentions: 12 },
          {
            entity: "Democracy",
            type: "CONCEPT",
            confidence: 0.88,
            mentions: 8,
          },
          { entity: "future", type: "CONCEPT", confidence: 0.82, mentions: 5 },
        ],
        sentimentBreakdown: { positive: 75, neutral: 20, negative: 5 },
        engagementRate: 12.5,
        reachEstimate: 2500,
        hashtagPerformance: [
          { tag: "#Election2024", mentions: 45, engagement: 892 },
          { tag: "#Democracy", mentions: 23, engagement: 456 },
        ],
      },
    },
    {
      id: 2,
      platform: "Instagram",
      author: "@janesmith",
      authorName: "Jane Smith",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      content:
        "Behind the scenes of our campaign event today. Thank you to everyone who came out to support! 🙏 #CampaignTrail",
      timestamp: "2024-01-22 12:15",
      likes: 892,
      comments: 67,
      shares: 45,
      sentiment: "positive",
      case: "Political Campaign 2024",
      image: "/placeholder.svg?height=400&width=400",
      analytics: {
        nerResults: [
          {
            entity: "Jane Smith",
            type: "PERSON",
            confidence: 0.98,
            mentions: 15,
          },
          {
            entity: "campaign event",
            type: "EVENT",
            confidence: 0.92,
            mentions: 10,
          },
          { entity: "support", type: "CONCEPT", confidence: 0.85, mentions: 7 },
        ],
        sentimentBreakdown: { positive: 85, neutral: 12, negative: 3 },
        engagementRate: 18.2,
        reachEstimate: 5500,
        hashtagPerformance: [
          { tag: "#CampaignTrail", mentions: 67, engagement: 1234 },
        ],
      },
    },
    {
      id: 3,
      platform: "Facebook",
      author: "Political News Daily",
      authorName: "Political News Daily",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      content:
        "BREAKING: New poll results show significant changes in voter preferences. Full analysis in our latest report.",
      timestamp: "2024-01-22 10:45",
      likes: 156,
      comments: 89,
      shares: 234,
      sentiment: "neutral",
      case: "Political Campaign 2024",
      image: null,
      analytics: {
        nerResults: [
          {
            entity: "poll results",
            type: "EVENT",
            confidence: 0.94,
            mentions: 18,
          },
          {
            entity: "voter preferences",
            type: "CONCEPT",
            confidence: 0.89,
            mentions: 12,
          },
          {
            entity: "analysis",
            type: "CONCEPT",
            confidence: 0.76,
            mentions: 8,
          },
        ],
        sentimentBreakdown: { positive: 45, neutral: 50, negative: 5 },
        engagementRate: 15.8,
        reachEstimate: 3200,
        hashtagPerformance: [],
      },
    },
    {
      id: 4,
      platform: "Twitter",
      author: "@newsreporter",
      authorName: "@newsreporter",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      content:
        "Concerning rhetoric detected in recent political discourse. We need to maintain civility in our democratic process.",
      timestamp: "2024-01-22 09:20",
      likes: 78,
      comments: 156,
      shares: 67,
      sentiment: "negative",
      case: "Crisis Management",
      image: null,
      analytics: {
        nerResults: [
          {
            entity: "rhetoric",
            type: "CONCEPT",
            confidence: 0.91,
            mentions: 8,
          },
          {
            entity: "political discourse",
            type: "CONCEPT",
            confidence: 0.87,
            mentions: 6,
          },
          {
            entity: "democratic process",
            type: "CONCEPT",
            confidence: 0.83,
            mentions: 4,
          },
        ],
        sentimentBreakdown: { positive: 15, neutral: 25, negative: 60 },
        engagementRate: 22.1,
        reachEstimate: 1800,
        hashtagPerformance: [],
      },
    },
    {
      id: 5,
      platform: "Instagram",
      author: "@youngactivist",
      authorName: "Young Activist",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      content:
        "Youth engagement event was incredible! The energy was amazing and so many young people are ready to make a difference! 🔥 #YouthVote #MakeADifference",
      timestamp: "2024-01-21 16:45",
      likes: 1247,
      comments: 89,
      shares: 156,
      sentiment: "positive",
      case: "Political Campaign 2024",
      image: "/placeholder.svg?height=400&width=400",
      analytics: {
        nerResults: [
          {
            entity: "Youth engagement",
            type: "EVENT",
            confidence: 0.96,
            mentions: 20,
          },
          {
            entity: "young people",
            type: "PERSON",
            confidence: 0.89,
            mentions: 15,
          },
          {
            entity: "difference",
            type: "CONCEPT",
            confidence: 0.82,
            mentions: 8,
          },
        ],
        sentimentBreakdown: { positive: 92, neutral: 6, negative: 2 },
        engagementRate: 25.3,
        reachEstimate: 6800,
        hashtagPerformance: [
          { tag: "#YouthVote", mentions: 89, engagement: 1567 },
          { tag: "#MakeADifference", mentions: 45, engagement: 892 },
        ],
      },
    },
    {
      id: 6,
      platform: "Instagram",
      author: "@mediareporter",
      authorName: "Media Reporter",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      content:
        "Exclusive interview with key political figures. Stay tuned for our in-depth coverage! 📺 #ExclusiveInterview #Politics",
      timestamp: "2024-01-21 14:30",
      likes: 567,
      comments: 45,
      shares: 78,
      sentiment: "neutral",
      case: "Political Campaign 2024",
      image: "/placeholder.svg?height=400&width=400",
      analytics: {
        nerResults: [
          {
            entity: "interview",
            type: "EVENT",
            confidence: 0.93,
            mentions: 12,
          },
          {
            entity: "political figures",
            type: "PERSON",
            confidence: 0.88,
            mentions: 8,
          },
          {
            entity: "coverage",
            type: "CONCEPT",
            confidence: 0.79,
            mentions: 5,
          },
        ],
        sentimentBreakdown: { positive: 65, neutral: 30, negative: 5 },
        engagementRate: 16.7,
        reachEstimate: 4200,
        hashtagPerformance: [
          { tag: "#ExclusiveInterview", mentions: 34, engagement: 678 },
          { tag: "#Politics", mentions: 56, engagement: 1123 },
        ],
      },
    },
    {
      id: 7,
      platform: "Instagram",
      author: "@johndoe",
      authorName: "John Doe",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      content:
        "Meeting with community leaders today. Together we can build a better future for everyone! 🤝 #CommunityFirst #Leadership",
      timestamp: "2024-01-21 11:20",
      likes: 892,
      comments: 123,
      shares: 67,
      sentiment: "positive",
      case: "Political Campaign 2024",
      image: "/placeholder.svg?height=400&width=400",
      analytics: {
        nerResults: [
          {
            entity: "John Doe",
            type: "PERSON",
            confidence: 0.97,
            mentions: 18,
          },
          {
            entity: "community leaders",
            type: "PERSON",
            confidence: 0.91,
            mentions: 12,
          },
          { entity: "future", type: "CONCEPT", confidence: 0.84, mentions: 9 },
        ],
        sentimentBreakdown: { positive: 88, neutral: 10, negative: 2 },
        engagementRate: 19.4,
        reachEstimate: 5100,
        hashtagPerformance: [
          { tag: "#CommunityFirst", mentions: 67, engagement: 1234 },
          { tag: "#Leadership", mentions: 43, engagement: 789 },
        ],
      },
    },
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.authorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlatform =
      platformFilter === "all" ||
      post.platform.toLowerCase() === platformFilter.toLowerCase();
    const matchesName =
      nameFilter === "all" ||
      post.authorName === nameFilter ||
      post.author === nameFilter;
    return matchesSearch && matchesPlatform && matchesName;
  });

  const getPlatformConfig = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes("twitter")) {
      return {
        icon: Twitter,
        color: "text-sky-500",
        bg: "bg-sky-500/10",
        border: "border-sky-500/20",
      };
    }
    if (p.includes("instagram")) {
      return {
        icon: Instagram,
        color: "text-pink-600",
        bg: "bg-pink-600/10",
        border: "border-pink-600/20",
      };
    }
    if (p.includes("facebook")) {
      return {
        icon: Facebook,
        color: "text-blue-600",
        bg: "bg-blue-600/10",
        border: "border-blue-600/20",
      };
    }
    if (p.includes("linkedin")) {
      return {
        icon: Linkedin,
        color: "text-blue-700",
        bg: "bg-blue-700/10",
        border: "border-blue-700/20",
      };
    }
    if (p.includes("youtube")) {
      return {
        icon: Youtube,
        color: "text-red-600",
        bg: "bg-red-600/10",
        border: "border-red-600/20",
      };
    }
    if (p.includes("tiktok")) {
      return {
        icon: Video,
        color: "text-black dark:text-white",
        bg: "bg-black/5 dark:bg-white/10",
        border: "border-black/10 dark:border-white/20",
      };
    }
    return {
      icon: User,
      color: "text-primary",
      bg: "bg-primary/10",
      border: "border-primary/20",
    };
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-green-600";
      case "negative":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  // Analytics Modal Component
  const AnalyticsModal = ({ post }: { post: any }) => {
    if (!post) return null;

    // NER Chart Configuration
    const nerChartOptions = {
      chart: { type: "bar" as const, height: 300, toolbar: { show: false } },
      colors: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"],
      plotOptions: {
        bar: {
          horizontal: true,
          columnWidth: "55%",
          borderRadius: 4,
        },
      },
      dataLabels: { enabled: true },
      xaxis: {
        categories: post.analytics.nerResults.map((item: any) => item.entity),
        labels: { style: { fontSize: "12px" } },
      },
      yaxis: { labels: { style: { fontSize: "12px" } } },
      grid: { strokeDashArray: 3 },
    };

    const nerChartSeries = [
      {
        name: "Mentions",
        data: post.analytics.nerResults.map((item: any) => item.mentions),
      },
    ];

    // Sentiment Chart Configuration
    const sentimentOptions = {
      chart: { type: "donut" as const, height: 300 },
      colors: ["#10B981", "#F59E0B", "#EF4444"],
      labels: ["Positive", "Neutral", "Negative"],
      legend: { position: "bottom" as const },
      plotOptions: {
        pie: {
          donut: {
            size: "70%",
            labels: {
              show: true,
              total: {
                show: true,
                label: "Total",
                fontSize: "16px",
                fontWeight: 600,
              },
            },
          },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: (val: number) => Math.round(val) + "%",
      },
    };

    const sentimentSeries = [
      post.analytics.sentimentBreakdown.positive,
      post.analytics.sentimentBreakdown.neutral,
      post.analytics.sentimentBreakdown.negative,
    ];

    return (
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>Content Analytics - {post.authorName}</span>
          </DialogTitle>
          <DialogDescription>
            Detailed AI analysis and insights for this social media post
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="ner">NER Analysis</TabsTrigger>
            <TabsTrigger value="sentiment">Sentiment</TabsTrigger>
            <TabsTrigger value="engagement">Engagement</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Post Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Post Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={post.authorAvatar || "/placeholder.svg"}
                      alt={post.authorName}
                    />
                    <AvatarFallback>
                      {post.authorName.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <p className="font-medium">{post.authorName}</p>
                      <Badge variant="outline">{post.platform}</Badge>
                      <span className="text-sm text-muted-foreground">
                        {post.timestamp}
                      </span>
                    </div>
                    <p className="text-sm mb-3">{post.content}</p>
                    {post.image && (
                      <div className="relative w-full max-w-md aspect-square mb-3">
                        <Image
                          src={post.image || "/placeholder.svg"}
                          alt="Post image"
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>
                    )}
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>{post.likes} likes</span>
                      <span>{post.comments} comments</span>
                      <span>{post.shares} shares</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Key Metrics */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Engagement Rate
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {post.analytics.engagementRate}%
                  </div>
                  <p className="text-xs text-muted-foreground">Above average</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Estimated Reach
                  </CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {post.analytics.reachEstimate.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">Unique users</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Sentiment Score
                  </CardTitle>
                  <div
                    className={`h-2 w-2 rounded-full ${
                      post.sentiment === "positive"
                        ? "bg-green-500"
                        : post.sentiment === "negative"
                        ? "bg-red-500"
                        : "bg-yellow-500"
                    }`}
                  />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold capitalize">
                    {post.sentiment}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {post.analytics.sentimentBreakdown.positive}% positive
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Entities Found
                  </CardTitle>
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {post.analytics.nerResults.length}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Named entities
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="ner" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Named Entity Recognition</CardTitle>
                  <DialogDescription>
                    Identified entities and their mention frequency
                  </DialogDescription>
                </CardHeader>
                <CardContent>
                  <Chart
                    options={nerChartOptions}
                    series={nerChartSeries}
                    type="bar"
                    height={300}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Entity Details</CardTitle>
                  <DialogDescription>
                    Confidence scores and entity types
                  </DialogDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {post.analytics.nerResults.map(
                      (entity: any, index: number) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 border rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <Badge variant="outline">{entity.type}</Badge>
                            <div>
                              <p className="font-medium">{entity.entity}</p>
                              <p className="text-sm text-muted-foreground">
                                {entity.mentions} mentions
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">
                              {(entity.confidence * 100).toFixed(1)}%
                            </p>
                            <Progress
                              value={entity.confidence * 100}
                              className="w-20"
                            />
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sentiment" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Sentiment Distribution</CardTitle>
                  <DialogDescription>
                    Overall sentiment analysis of the post
                  </DialogDescription>
                </CardHeader>
                <CardContent>
                  <Chart
                    options={sentimentOptions}
                    series={sentimentSeries}
                    type="donut"
                    height={300}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sentiment Breakdown</CardTitle>
                  <DialogDescription>
                    Detailed sentiment metrics
                  </DialogDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-green-600">
                        Positive
                      </span>
                      <span className="text-sm">
                        {post.analytics.sentimentBreakdown.positive}%
                      </span>
                    </div>
                    <Progress
                      value={post.analytics.sentimentBreakdown.positive}
                      className="h-2"
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-yellow-600">
                        Neutral
                      </span>
                      <span className="text-sm">
                        {post.analytics.sentimentBreakdown.neutral}%
                      </span>
                    </div>
                    <Progress
                      value={post.analytics.sentimentBreakdown.neutral}
                      className="h-2"
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-red-600">
                        Negative
                      </span>
                      <span className="text-sm">
                        {post.analytics.sentimentBreakdown.negative}%
                      </span>
                    </div>
                    <Progress
                      value={post.analytics.sentimentBreakdown.negative}
                      className="h-2"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="engagement" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Engagement Metrics</CardTitle>
                  <DialogDescription>
                    Post performance and reach analysis
                  </DialogDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-pink-600">
                        {post.likes}
                      </div>
                      <p className="text-sm text-muted-foreground">Likes</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {post.comments}
                      </div>
                      <p className="text-sm text-muted-foreground">Comments</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {post.shares}
                      </div>
                      <p className="text-sm text-muted-foreground">Shares</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {post.analytics.engagementRate}%
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Engagement Rate
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {post.analytics.hashtagPerformance.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Hashtag Performance</CardTitle>
                    <DialogDescription>
                      Performance metrics for hashtags used
                    </DialogDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {post.analytics.hashtagPerformance.map(
                        (hashtag: any, index: number) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 border rounded-lg"
                          >
                            <div>
                              <p className="font-medium text-blue-600">
                                {hashtag.tag}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {hashtag.mentions} mentions
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">
                                {hashtag.engagement} engagement
                              </p>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    );
  };

  // Instagram post card component
  const InstagramPostCard = ({ post }: { post: any }) => {
    const platformConfig = getPlatformConfig(post.platform);
    const PlatformIcon = platformConfig.icon;

    return (
      <Dialog>
        <DialogTrigger asChild>
          <Card className="hover:shadow-md transition-shadow overflow-hidden cursor-pointer">
            <CardContent className="p-0">
              {/* Header */}
              <div className="p-4 pb-3">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium border ${platformConfig.bg} ${platformConfig.color} ${platformConfig.border}`}
                    >
                      <PlatformIcon className="h-3 w-3" />
                      {post.platform}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={post.authorAvatar || "/placeholder.svg"}
                      alt={post.authorName}
                    />
                    <AvatarFallback>
                      {post.authorName.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{post.authorName}</p>
                    <p className="text-xs text-muted-foreground">
                      {post.author}
                    </p>
                  </div>
                </div>
              </div>

              {/* Image */}
              {post.image && (
                <div className="relative aspect-square">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt="Post image"
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-4 space-y-3">
                {/* Engagement Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Heart className="h-4 w-4" />
                      <span>{post.likes.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>{post.comments}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Share className="h-4 w-4" />
                      <span>{post.shares}</span>
                    </div>
                  </div>
                  <div
                    className={`font-medium text-xs ${getSentimentColor(
                      post.sentiment
                    )}`}
                  >
                    {post.sentiment}
                  </div>
                </div>

                {/* Caption */}
                <div>
                  <p className="text-sm">
                    <span className="font-medium">{post.authorName}</span>{" "}
                    <span>{post.content}</span>
                  </p>
                </div>

                {/* Timestamp */}
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center">
                    <Calendar className="mr-1 h-3 w-3" />
                    {post.timestamp}
                  </div>
                  <div className="flex items-center space-x-1">
                    <BarChart3 className="h-3 w-3" />
                    <span>View Analytics</span>
                  </div>
                </div>

                {/* Case Badge */}
                <div className="pt-2 border-t">
                  <Badge variant="secondary" className="text-xs">
                    {post.case}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </DialogTrigger>
        <AnalyticsModal post={post} />
      </Dialog>
    );
  };

  // Regular post card component
  const RegularPostCard = ({ post }: { post: any }) => {
    const platformConfig = getPlatformConfig(post.platform);
    const PlatformIcon = platformConfig.icon;

    return (
      <Dialog>
        <DialogTrigger asChild>
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium border ${platformConfig.bg} ${platformConfig.color} ${platformConfig.border}`}
                  >
                    <PlatformIcon className="h-3 w-3" />
                    {post.platform}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
              <div className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={post.authorAvatar || "/placeholder.svg"}
                    alt={post.authorName}
                  />
                  <AvatarFallback>
                    {post.authorName.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{post.authorName}</p>
                  <p className="text-xs text-muted-foreground">{post.author}</p>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="mr-1 h-3 w-3" />
                    {post.timestamp}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">{post.content}</p>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <Heart className="mr-1 h-3 w-3" />
                    {post.likes}
                  </div>
                  <div className="flex items-center">
                    <MessageCircle className="mr-1 h-3 w-3" />
                    {post.comments}
                  </div>
                  <div className="flex items-center">
                    <Share className="mr-1 h-3 w-3" />
                    {post.shares}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div
                    className={`font-medium ${getSentimentColor(
                      post.sentiment
                    )}`}
                  >
                    {post.sentiment}
                  </div>
                  <div className="flex items-center space-x-1">
                    <BarChart3 className="h-3 w-3" />
                    <span>Analytics</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t">
                <Badge variant="secondary" className="text-xs">
                  {post.case}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </DialogTrigger>
        <AnalyticsModal post={post} />
      </Dialog>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center space-x-2 flex-1">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search posts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={platformFilter} onValueChange={setPlatformFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Platforms</SelectItem>
              <SelectItem value="twitter">Twitter</SelectItem>
              <SelectItem value="instagram">Instagram</SelectItem>
              <SelectItem value="facebook">Facebook</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center space-x-2">
          <User className="h-4 w-4 text-muted-foreground" />
          <Select value={nameFilter} onValueChange={setNameFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Filter by Name" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Names</SelectItem>
              {biodataNames.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === "card" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("card")}
          >
            Card
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            List
          </Button>
        </div>
      </div>

      {/* Content Grid/List */}
      <div
        className={
          viewMode === "card"
            ? "grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            : "space-y-4"
        }
      >
        {filteredPosts.map((post) => (
          <div key={post.id}>
            {post.platform.toLowerCase() === "instagram" ? (
              <InstagramPostCard post={post} />
            ) : (
              <RegularPostCard post={post} />
            )}
          </div>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No content found</h3>
            <p className="text-muted-foreground text-center">
              Try adjusting your search terms or filters to find the content
              you're looking for.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
