"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Search,
  Eye,
  CheckCircle,
  Clock,
  Download,
  User,
  Calendar,
  BarChart3,
  MessageSquare,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const mockSubmissions = [
  {
    id: "SUB-001",
    profileName: "John Politician",
    platform: "Twitter",
    submittedBy: "Admin User",
    submittedAt: "2024-01-20 14:30",
    status: "pending",
    priority: "high",
    caseId: "Political Campaign 2024",
    subcaseId: "Twitter Analysis",
    summary:
      "Comprehensive analysis of political discourse and sentiment tracking for campaign monitoring.",
    totalFollowers: 125000,
    totalPosts: 8500,
    engagementRate: 12.3,
    sentimentScore: 78,
  },
  {
    id: "SUB-002",
    profileName: "Sarah Activist",
    platform: "Instagram",
    submittedBy: "Admin User",
    submittedAt: "2024-01-20 10:15",
    status: "in_progress",
    priority: "medium",
    caseId: "Brand Reputation Analysis",
    subcaseId: "Social Media Mentions",
    summary:
      "Brand reputation monitoring and influencer impact analysis for marketing campaign.",
    totalFollowers: 89000,
    totalPosts: 1800,
    engagementRate: 6.8,
    sentimentScore: 85,
  },
  {
    id: "SUB-003",
    profileName: "Mike Journalist",
    platform: "LinkedIn",
    submittedBy: "Admin User",
    submittedAt: "2024-01-19 16:45",
    status: "completed",
    priority: "low",
    caseId: "Crisis Management",
    subcaseId: "Media Coverage",
    summary:
      "Professional network analysis and media influence tracking during crisis period.",
    totalFollowers: 45000,
    totalPosts: 500,
    engagementRate: 7.1,
    sentimentScore: 65,
    analysisNotes:
      "Completed comprehensive analysis. Media coverage shows neutral to positive sentiment with strong professional engagement.",
    completedAt: "2024-01-19 18:30",
    analyst: "Jane Analyst",
  },
  {
    id: "SUB-004",
    profileName: "Emily Blogger",
    platform: "Facebook",
    submittedBy: "Admin User",
    submittedAt: "2024-01-19 09:20",
    status: "pending",
    priority: "high",
    caseId: "Influencer Campaign Tracking",
    subcaseId: "Content Analysis",
    summary:
      "Influencer content analysis and audience engagement patterns for campaign effectiveness.",
    totalFollowers: 156000,
    totalPosts: 2100,
    engagementRate: 9.2,
    sentimentScore: 72,
  },
  {
    id: "SUB-005",
    profileName: "David Analyst",
    platform: "Twitter",
    submittedBy: "Admin User",
    submittedAt: "2024-01-18 13:10",
    status: "in_progress",
    priority: "medium",
    caseId: "Political Campaign 2024",
    subcaseId: "Sentiment Tracking",
    summary:
      "Real-time sentiment analysis and public opinion tracking for political campaign strategy.",
    totalFollowers: 67000,
    totalPosts: 3200,
    engagementRate: 8.7,
    sentimentScore: 69,
  },
];

export function ProfileList() {
  const [submissions, setSubmissions] = useState(mockSubmissions);
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  const [analysisNotes, setAnalysisNotes] = useState("");

  const filteredSubmissions = submissions.filter((submission) => {
    const matchesStatus =
      statusFilter === "all" || submission.status === statusFilter;
    const matchesPriority =
      priorityFilter === "all" || submission.priority === priorityFilter;
    const matchesSearch =
      submission.profileName
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      submission.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.platform.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesPriority && matchesSearch;
  });

  const handleStatusUpdate = (
    submissionId: string,
    newStatus: string,
    notes?: string
  ) => {
    setSubmissions(
      submissions.map((sub) =>
        sub.id === submissionId
          ? {
              ...sub,
              status: newStatus,
              ...(newStatus === "completed" && {
                analysisNotes: notes,
                completedAt: new Date()
                  .toISOString()
                  .slice(0, 16)
                  .replace("T", " "),
                analyst: "Jane Analyst",
              }),
            }
          : sub
      )
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
            Pending
          </Badge>
        );
      case "in_progress":
        return (
          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
            In Progress
          </Badge>
        );
      case "completed":
        return (
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
            Completed
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return (
          <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
            High
          </Badge>
        );
      case "medium":
        return (
          <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300">
            Medium
          </Badge>
        );
      case "low":
        return (
          <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
            Low
          </Badge>
        );
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  const getStatusCount = (status: string) => {
    return submissions.filter((sub) => sub.status === status).length;
  };

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Profile Analysis
          </h1>
          <p className="text-muted-foreground">
            Review and analyze submitted profiles from admin team
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending
            </CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {getStatusCount("pending")}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting analysis</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              In Progress
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {getStatusCount("in_progress")}
            </div>
            <p className="text-xs text-muted-foreground">Currently analyzing</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completed
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {getStatusCount("completed")}
            </div>
            <p className="text-xs text-muted-foreground">Analysis complete</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total
            </CardTitle>
            <User className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {submissions.length}
            </div>
            <p className="text-xs text-muted-foreground">All submissions</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search by profile name, case, or platform..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-background border-input text-foreground placeholder-muted-foreground"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40 bg-background border-input text-foreground">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-40 bg-background border-input text-foreground">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="all">All Priority</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Profile Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubmissions.map((submission) => (
          <Card
            key={submission.id}
            className="bg-card border-border hover:shadow-lg transition-shadow"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-purple-600 text-white text-sm">
                      {submission.profileName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-foreground font-semibold">
                      {submission.profileName}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {submission.platform}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  {getStatusBadge(submission.status)}
                  {getPriorityBadge(submission.priority)}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Case Info */}
              <div>
                <p className="text-foreground font-medium text-sm">
                  {submission.caseId}
                </p>
                <p className="text-muted-foreground text-sm">
                  {submission.subcaseId}
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Followers</p>
                  <p className="text-foreground font-semibold">
                    {submission.totalFollowers.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Posts</p>
                  <p className="text-foreground font-semibold">
                    {submission.totalPosts.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Engagement</p>
                  <p className="text-foreground font-semibold">
                    {submission.engagementRate}%
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Sentiment</p>
                  <p className="text-foreground font-semibold">
                    {submission.sentimentScore}%
                  </p>
                </div>
              </div>

              {/* Summary */}
              <div>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {submission.summary}
                </p>
              </div>

              {/* Submission Info */}
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {submission.submittedAt}
                </div>
                <span>by {submission.submittedBy}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-input text-muted-foreground bg-transparent"
                      onClick={() => setSelectedSubmission(submission)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl bg-card border-border">
                    <DialogHeader>
                      <DialogTitle className="text-foreground">
                        Profile Analysis - {selectedSubmission?.profileName}
                      </DialogTitle>
                    </DialogHeader>
                    {selectedSubmission && (
                      <div className="space-y-6">
                        {/* Profile Overview */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <h4 className="text-foreground font-semibold mb-2">
                                Profile Information
                              </h4>
                              <div className="bg-background rounded-lg p-4 space-y-2">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Name:
                                  </span>
                                  <span className="text-foreground">
                                    {selectedSubmission.profileName}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Platform:
                                  </span>
                                  <span className="text-foreground">
                                    {selectedSubmission.platform}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Followers:
                                  </span>
                                  <span className="text-foreground">
                                    {selectedSubmission.totalFollowers.toLocaleString()}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Posts:
                                  </span>
                                  <span className="text-foreground">
                                    {selectedSubmission.totalPosts.toLocaleString()}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Engagement:
                                  </span>
                                  <span className="text-foreground">
                                    {selectedSubmission.engagementRate}%
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Sentiment:
                                  </span>
                                  <span className="text-foreground">
                                    {selectedSubmission.sentimentScore}%
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <h4 className="text-foreground font-semibold mb-2">
                                Submission Details
                              </h4>
                              <div className="bg-background rounded-lg p-4 space-y-2">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Case:
                                  </span>
                                  <span className="text-foreground">
                                    {selectedSubmission.caseId}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Subcase:
                                  </span>
                                  <span className="text-foreground">
                                    {selectedSubmission.subcaseId}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Priority:
                                  </span>
                                  {getPriorityBadge(
                                    selectedSubmission.priority
                                  )}
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Status:
                                  </span>
                                  {getStatusBadge(selectedSubmission.status)}
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">
                                    Submitted:
                                  </span>
                                  <span className="text-foreground">
                                    {selectedSubmission.submittedAt}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Summary */}
                        <div>
                          <h4 className="text-foreground font-semibold mb-2">
                            Analysis Summary
                          </h4>
                          <div className="bg-background rounded-lg p-4">
                            <p className="text-foreground">
                              {selectedSubmission.summary}
                            </p>
                          </div>
                        </div>

                        {/* Analysis Notes */}
                        {selectedSubmission.status === "completed" &&
                          selectedSubmission.analysisNotes && (
                            <div>
                              <h4 className="text-foreground font-semibold mb-2">
                                Analysis Notes
                              </h4>
                              <div className="bg-background rounded-lg p-4">
                                <p className="text-foreground">
                                  {selectedSubmission.analysisNotes}
                                </p>
                                <div className="mt-2 text-sm text-muted-foreground">
                                  Completed by {selectedSubmission.analyst} on{" "}
                                  {selectedSubmission.completedAt}
                                </div>
                              </div>
                            </div>
                          )}

                        {/* Action Buttons */}
                        {selectedSubmission.status !== "completed" && (
                          <div className="space-y-4">
                            <div>
                              <Label
                                htmlFor="analysis-notes"
                                className="text-foreground"
                              >
                                Analysis Notes
                              </Label>
                              <Textarea
                                id="analysis-notes"
                                value={analysisNotes}
                                onChange={(e) =>
                                  setAnalysisNotes(e.target.value)
                                }
                                className="bg-background border-input text-foreground mt-2"
                                placeholder="Enter your analysis notes here..."
                                rows={4}
                              />
                            </div>
                            <div className="flex space-x-3">
                              <Button
                                onClick={() => {
                                  handleStatusUpdate(
                                    selectedSubmission.id,
                                    "in_progress"
                                  );
                                  setSelectedSubmission(null);
                                }}
                                className="bg-blue-600 hover:bg-blue-700"
                                disabled={
                                  selectedSubmission.status === "in_progress"
                                }
                              >
                                Start Analysis
                              </Button>
                              <Button
                                onClick={() => {
                                  if (analysisNotes.trim()) {
                                    handleStatusUpdate(
                                      selectedSubmission.id,
                                      "completed",
                                      analysisNotes
                                    );
                                    setAnalysisNotes("");
                                    setSelectedSubmission(null);
                                  }
                                }}
                                className="bg-green-600 hover:bg-green-700"
                                disabled={!analysisNotes.trim()}
                              >
                                Complete Analysis
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </DialogContent>
                </Dialog>

                <div className="flex space-x-2">
                  {submission.status === "pending" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-blue-600 hover:text-blue-700"
                      onClick={() =>
                        handleStatusUpdate(submission.id, "in_progress")
                      }
                    >
                      Start
                    </Button>
                  )}

                  {submission.status === "completed" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-green-600 hover:text-green-700"
                    >
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  )}

                  {submission.status === "in_progress" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSubmissions.length === 0 && (
        <div className="text-center py-12">
          <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No profiles found
          </h3>
          <p className="text-muted-foreground">
            No profiles match your current filters.
          </p>
        </div>
      )}
    </div>
  );
}
