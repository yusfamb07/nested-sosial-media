"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Clock,
  CheckCircle,
  BarChart3,
  TrendingUp,
  Calendar,
  Target,
  Award,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

const statsCards = [
  {
    title: "Pending Reviews",
    value: "12",
    description: "Awaiting analysis",
    icon: Clock,
    color: "text-yellow-500",
    change: "+2 from yesterday",
    changeType: "increase",
  },
  {
    title: "Completed Today",
    value: "8",
    description: "Analysis completed",
    icon: CheckCircle,
    color: "text-green-500",
    change: "+3 from yesterday",
    changeType: "increase",
  },
  {
    title: "In Progress",
    value: "5",
    description: "Currently analyzing",
    icon: BarChart3,
    color: "text-blue-500",
    change: "Same as yesterday",
    changeType: "neutral",
  },
  {
    title: "This Week",
    value: "45",
    description: "Total completed",
    icon: Target,
    color: "text-purple-500",
    change: "+12 from last week",
    changeType: "increase",
  },
];

const recentActivity = [
  {
    id: "1",
    action: "Completed analysis",
    profile: "John Politician",
    platform: "Twitter",
    time: "2 hours ago",
    status: "completed",
  },
  {
    id: "2",
    action: "Started analysis",
    profile: "Sarah Activist",
    platform: "Instagram",
    time: "4 hours ago",
    status: "in_progress",
  },
  {
    id: "3",
    action: "Completed analysis",
    profile: "Mike Journalist",
    platform: "LinkedIn",
    time: "6 hours ago",
    status: "completed",
  },
  {
    id: "4",
    action: "Received submission",
    profile: "Emily Blogger",
    platform: "Facebook",
    time: "8 hours ago",
    status: "pending",
  },
];

const weeklyProgress = [
  { day: "Mon", completed: 8, target: 10 },
  { day: "Tue", completed: 12, target: 10 },
  { day: "Wed", completed: 6, target: 10 },
  { day: "Thu", completed: 9, target: 10 },
  { day: "Fri", completed: 10, target: 10 },
  { day: "Sat", completed: 0, target: 5 },
  { day: "Sun", completed: 0, target: 5 },
];

export function AnalystDashboardHome() {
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

  return (
    <div className="p-6 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Analyst Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here's your analysis overview
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            className="border-input text-muted-foreground bg-transparent"
          >
            <Calendar className="h-4 w-4 mr-2" />
            This Week
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {stat.value}
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  {stat.description}
                </p>
                <div
                  className={`text-xs ${
                    stat.changeType === "increase"
                      ? "text-green-600"
                      : stat.changeType === "decrease"
                      ? "text-red-600"
                      : "text-muted-foreground"
                  }`}
                >
                  {stat.change}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Progress */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-blue-400" />
                Weekly Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weeklyProgress.map((day, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-foreground">
                        {day.day}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {day.completed}/{day.target} completed
                      </span>
                    </div>
                    <Progress
                      value={(day.completed / day.target) * 100}
                      className="h-2"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-background rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Weekly Target
                    </p>
                    <p className="text-xs text-muted-foreground">
                      45/50 analyses completed
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-medium text-foreground">
                      90%
                    </span>
                  </div>
                </div>
                <Progress value={90} className="h-2 mt-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-purple-600 text-white text-xs">
                        {activity.profile
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-foreground">
                          {activity.action}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {activity.time}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {activity.profile} • {activity.platform}
                      </p>
                      {getStatusBadge(activity.status)}
                    </div>
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                className="w-full mt-4 border-input text-muted-foreground bg-transparent"
              >
                View All Activity
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 h-20 flex-col">
              <Clock className="h-6 w-6 mb-2" />
              <span>View Pending</span>
              <span className="text-xs opacity-80">12 profiles</span>
            </Button>

            <Button
              variant="outline"
              className="border-input text-muted-foreground bg-transparent h-20 flex-col"
            >
              <BarChart3 className="h-6 w-6 mb-2" />
              <span>In Progress</span>
              <span className="text-xs opacity-80">5 profiles</span>
            </Button>

            <Button
              variant="outline"
              className="border-input text-muted-foreground bg-transparent h-20 flex-col"
            >
              <CheckCircle className="h-6 w-6 mb-2" />
              <span>Completed</span>
              <span className="text-xs opacity-80">45 this week</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
