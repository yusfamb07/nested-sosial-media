"use client";

import { CardDescription } from "@/components/ui/card";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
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
  Download,
  Eye,
  User,
  Calendar,
  Heart,
  MessageCircle,
  Share,
} from "lucide-react";
import Image from "next/image";

export function PhotoGalleryTab({ profile }: PhotoGalleryTabProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [contentFilter, setContentFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [engagementFilter, setEngagementFilter] = useState("all");
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);

  const allPhotos = [
    {
      id: 1,
      url: "/placeholder.svg?height=300&width=300",
      platform: "Instagram",
      account: "@johndoe",
      accountName: "John Doe",
      caption: "Campaign rally in Jakarta - amazing turnout! #Election2024",
      timestamp: "2024-01-22 15:30",
      likes: 1247,
      comments: 89,
      shares: 45,
      case: "Political Campaign 2024",
      tags: ["rally", "jakarta", "campaign"],
      sentiment: "positive",
      engagement: 1381,
      hashtags: ["#Election2024"],
      location: "Jakarta, Indonesia",
    },
    {
      id: 2,
      url: "/placeholder.svg?height=300&width=300",
      platform: "Twitter",
      account: "@janesmith",
      accountName: "Jane Smith",
      caption: "Behind the scenes preparation for tonight's debate",
      timestamp: "2024-01-22 12:45",
      likes: 567,
      comments: 34,
      shares: 23,
      case: "Political Campaign 2024",
      tags: ["debate", "preparation", "backstage"],
      sentiment: "neutral",
      engagement: 624,
      hashtags: [],
      location: "Studio, Jakarta",
    },
    {
      id: 3,
      url: "/placeholder.svg?height=300&width=300",
      platform: "Facebook",
      account: "Political News Daily",
      accountName: "Political News Daily",
      caption: "Exclusive: First look at the new campaign headquarters",
      timestamp: "2024-01-21 18:20",
      likes: 892,
      comments: 156,
      shares: 78,
      case: "Political Campaign 2024",
      tags: ["headquarters", "exclusive", "campaign"],
      sentiment: "positive",
      engagement: 1126,
      hashtags: [],
      location: "Campaign HQ, Jakarta",
    },
    {
      id: 4,
      url: "/placeholder.svg?height=300&width=300",
      platform: "Instagram",
      account: "@youngvoter",
      accountName: "Young Voter",
      caption: "Youth engagement event was incredible! 🔥 #YouthVote",
      timestamp: "2024-01-21 14:15",
      likes: 2341,
      comments: 234,
      shares: 167,
      case: "Political Campaign 2024",
      tags: ["youth", "engagement", "event"],
      sentiment: "positive",
      engagement: 2742,
      hashtags: ["#YouthVote"],
      location: "University Campus, Bandung",
    },
    {
      id: 5,
      url: "/placeholder.svg?height=300&width=300",
      platform: "TikTok",
      account: "@politicalwatch",
      accountName: "Political Watch",
      caption: "Quick analysis of today's political developments",
      timestamp: "2024-01-20 20:30",
      likes: 4567,
      comments: 678,
      shares: 234,
      case: "Crisis Management",
      tags: ["analysis", "political", "developments"],
      sentiment: "neutral",
      engagement: 5479,
      hashtags: [],
      location: "News Studio, Jakarta",
    },
    {
      id: 6,
      url: "/placeholder.svg?height=300&width=300",
      platform: "Twitter",
      account: "@newsreporter",
      accountName: "News Reporter",
      caption: "Press conference highlights from this morning",
      timestamp: "2024-01-20 11:45",
      likes: 345,
      comments: 67,
      shares: 89,
      case: "Crisis Management",
      tags: ["press", "conference", "news"],
      sentiment: "neutral",
      engagement: 501,
      hashtags: [],
      location: "Press Room, Jakarta",
    },
    {
      id: 7,
      url: "/placeholder.svg?height=300&width=300",
      platform: "Instagram",
      account: "@mediareporter",
      accountName: "Media Reporter",
      caption:
        "Exclusive interview with key political figures 📺 #ExclusiveInterview",
      timestamp: "2024-01-19 16:30",
      likes: 1567,
      comments: 123,
      shares: 89,
      case: "Political Campaign 2024",
      tags: ["interview", "exclusive", "political"],
      sentiment: "positive",
      engagement: 1779,
      hashtags: ["#ExclusiveInterview"],
      location: "TV Studio, Jakarta",
    },
    {
      id: 8,
      url: "/placeholder.svg?height=300&width=300",
      platform: "Facebook",
      account: "Community Voice",
      accountName: "Community Voice",
      caption: "Local community gathering discussing civic engagement",
      timestamp: "2024-01-19 14:20",
      likes: 234,
      comments: 45,
      shares: 67,
      case: "Political Campaign 2024",
      tags: ["community", "civic", "engagement"],
      sentiment: "positive",
      engagement: 346,
      hashtags: [],
      location: "Community Center, Surabaya",
    },
    {
      id: 9,
      url: "/placeholder.svg?height=300&width=300",
      platform: "Instagram",
      account: "@activistgroup",
      accountName: "Activist Group",
      caption:
        "Peaceful demonstration for democratic rights ✊ #Democracy #Rights",
      timestamp: "2024-01-18 10:15",
      likes: 3456,
      comments: 567,
      shares: 234,
      case: "Crisis Management",
      tags: ["demonstration", "rights", "democracy"],
      sentiment: "positive",
      engagement: 4257,
      hashtags: ["#Democracy", "#Rights"],
      location: "City Square, Jakarta",
    },
    {
      id: 10,
      url: "/placeholder.svg?height=300&width=300",
      platform: "TikTok",
      account: "@trendingnews",
      accountName: "Trending News",
      caption: "Breaking: Major policy announcement impacts social media",
      timestamp: "2024-01-17 09:30",
      likes: 6789,
      comments: 890,
      shares: 456,
      case: "Crisis Management",
      tags: ["breaking", "policy", "announcement"],
      sentiment: "neutral",
      engagement: 8135,
      hashtags: [],
      location: "Government Building, Jakarta",
    },
  ];

  // Filter photos based on current filters
  const filteredPhotos = allPhotos.filter((photo) => {
    const matchesSearch =
      photo.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
      photo.account.toLowerCase().includes(searchTerm.toLowerCase()) ||
      photo.accountName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      photo.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      photo.hashtags.some((hashtag) =>
        hashtag.toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      photo.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPlatform =
      platformFilter === "all" ||
      photo.platform.toLowerCase() === platformFilter.toLowerCase();

    const matchesContent =
      contentFilter === "all" ||
      (contentFilter === "positive" && photo.sentiment === "positive") ||
      (contentFilter === "negative" && photo.sentiment === "negative") ||
      (contentFilter === "neutral" && photo.sentiment === "neutral") ||
      (contentFilter === "with-hashtags" && photo.hashtags.length > 0) ||
      (contentFilter === "high-engagement" && photo.engagement > 1000);

    const matchesDate =
      dateFilter === "all" ||
      (dateFilter === "today" && photo.timestamp.includes("2024-01-22")) ||
      (dateFilter === "yesterday" && photo.timestamp.includes("2024-01-21")) ||
      (dateFilter === "week" && photo.timestamp.includes("2024-01-2"));

    const matchesEngagement =
      engagementFilter === "all" ||
      (engagementFilter === "high" && photo.engagement > 2000) ||
      (engagementFilter === "medium" &&
        photo.engagement >= 500 &&
        photo.engagement <= 2000) ||
      (engagementFilter === "low" && photo.engagement < 500);

    return (
      matchesSearch &&
      matchesPlatform &&
      matchesContent &&
      matchesDate &&
      matchesEngagement
    );
  });

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "twitter":
        return "bg-blue-500";
      case "instagram":
        return "bg-pink-500";
      case "facebook":
        return "bg-blue-600";
      case "tiktok":
        return "bg-black";
      default:
        return "bg-gray-500";
    }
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

  const getEngagementLevel = (engagement: number) => {
    if (engagement > 2000) return "High";
    if (engagement >= 500) return "Medium";
    return "Low";
  };

  const getEngagementColor = (engagement: number) => {
    if (engagement > 2000) return "text-green-600";
    if (engagement >= 500) return "text-yellow-600";
    return "text-gray-600";
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Photo Gallery</h2>
          <p className="text-muted-foreground">
            Collected images and media from monitored social media accounts
          </p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Export All
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Filtered Photos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredPhotos.length}</div>
            <p className="text-xs text-muted-foreground">
              Matching your filters
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {filteredPhotos
                .reduce((sum, photo) => sum + photo.engagement, 0)
                .toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Likes + Comments + Shares
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {filteredPhotos.length > 0
                ? Math.round(
                    filteredPhotos.reduce(
                      (sum, photo) => sum + photo.engagement,
                      0
                    ) / filteredPhotos.length
                  )
                : 0}
            </div>
            <p className="text-xs text-muted-foreground">Per photo</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Platforms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(filteredPhotos.map((p) => p.platform)).size}
            </div>
            <p className="text-xs text-muted-foreground">Different platforms</p>
          </CardContent>
        </Card>
      </div>

      {/* No Results Message */}
      {filteredPhotos.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              No photos match your filters
            </h3>
            <p className="text-muted-foreground text-center mb-4">
              Try adjusting your search terms or filters to find the photos
              you're looking for.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setPlatformFilter("all");
                setContentFilter("all");
                setEngagementFilter("all");
                setDateFilter("all");
              }}
            >
              Clear All Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Photo Grid - Only show if there are filtered photos */}
      {filteredPhotos.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredPhotos.map((photo) => (
            <Dialog key={photo.id}>
              <DialogTrigger asChild>
                <Card className="hover:shadow-md transition-shadow cursor-pointer group">
                  <CardContent className="p-0">
                    <div className="relative aspect-square">
                      <Image
                        src={photo.url || "/placeholder.svg"}
                        alt={photo.caption}
                        fill
                        className="object-cover rounded-t-lg"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors rounded-t-lg" />
                      <div className="absolute top-2 left-2">
                        <div
                          className={`w-3 h-3 rounded-full ${getPlatformColor(
                            photo.platform
                          )}`}
                        />
                      </div>
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="sm" variant="secondary">
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="flex items-center justify-between">
                          <Badge
                            variant="outline"
                            className="text-xs bg-white/90"
                          >
                            {photo.platform}
                          </Badge>
                          <Badge
                            variant="secondary"
                            className={`text-xs bg-white/90 ${getSentimentColor(
                              photo.sentiment
                            )}`}
                          >
                            {photo.sentiment}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge
                          variant="outline"
                          className={`text-xs ${getEngagementColor(
                            photo.engagement
                          )}`}
                        >
                          {getEngagementLevel(photo.engagement)} Engagement
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {photo.engagement.toLocaleString()} total
                        </span>
                      </div>
                      <p className="text-sm line-clamp-2">{photo.caption}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center">
                          <User className="mr-1 h-3 w-3" />
                          {photo.account}
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center">
                            <Heart className="mr-1 h-3 w-3" />
                            {photo.likes}
                          </div>
                          <div className="flex items-center">
                            <MessageCircle className="mr-1 h-3 w-3" />
                            {photo.comments}
                          </div>
                          <div className="flex items-center">
                            <Share className="mr-1 h-3 w-3" />
                            {photo.shares}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t">
                        <div className="flex items-center">
                          <Calendar className="mr-1 h-3 w-3" />
                          {photo.timestamp}
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {photo.case}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <div
                      className={`w-3 h-3 rounded-full ${getPlatformColor(
                        photo.platform
                      )}`}
                    />
                    <span>
                      {photo.platform} - {photo.account}
                    </span>
                  </DialogTitle>
                  <DialogDescription>
                    Posted on {photo.timestamp}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="relative aspect-square">
                    <Image
                      src={photo.url || "/placeholder.svg"}
                      alt={photo.caption}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Caption</h4>
                      <p className="text-sm">{photo.caption}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Engagement Metrics</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Likes:</span>
                          <span className="ml-2 font-medium">
                            {photo.likes.toLocaleString()}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">
                            Comments:
                          </span>
                          <span className="ml-2 font-medium">
                            {photo.comments.toLocaleString()}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Shares:</span>
                          <span className="ml-2 font-medium">
                            {photo.shares.toLocaleString()}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Total:</span>
                          <span className="ml-2 font-medium">
                            {photo.engagement.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Content Analysis</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">
                            Sentiment:
                          </span>
                          <Badge
                            variant="secondary"
                            className={`text-xs ${getSentimentColor(
                              photo.sentiment
                            )}`}
                          >
                            {photo.sentiment}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">
                            Engagement Level:
                          </span>
                          <Badge
                            variant="outline"
                            className={`text-xs ${getEngagementColor(
                              photo.engagement
                            )}`}
                          >
                            {getEngagementLevel(photo.engagement)}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">
                            Location:
                          </span>
                          <span className="text-sm font-medium">
                            {photo.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Tags</h4>
                      <div className="flex flex-wrap gap-1">
                        {photo.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs"
                          >
                            #{tag}
                          </Badge>
                        ))}
                        {photo.hashtags.map((hashtag) => (
                          <Badge
                            key={hashtag}
                            variant="outline"
                            className="text-xs"
                          >
                            {hashtag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Case</h4>
                      <Badge variant="outline">{photo.case}</Badge>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm">
                        <Download className="mr-2 h-3 w-3" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline">
                        View Original
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      )}
    </div>
  );
}
