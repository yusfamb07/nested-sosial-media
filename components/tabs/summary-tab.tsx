"use client";

import {
  User,
  MapPin,
  Calendar,
  Globe,
  Mail,
  Phone,
  Building,
  GraduationCap,
  Briefcase,
  Users,
  TrendingUp,
  Activity,
  Award,
  ExternalLink,
  Verified,
  Heart,
  MessageCircle,
  Share,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import type { Profile } from "../folder-viewer";

interface SummaryTabProps {
  profile: Profile;
}

// Mock comprehensive profile data
const mockProfileData = {
  // Personal Information
  personalInfo: {
    fullName: "John Michael Politician",
    displayName: "John Politician",
    dateOfBirth: "March 15, 1975",
    age: 49,
    nationality: "American",
    location: "Washington, DC, United States",
    email: "john.politician@congress.gov",
    phone: "+1 (202) 555-0123",
    website: "johnpolitician.com",
    avatar: "/placeholder.svg?height=120&width=120&text=JP",
  },

  // Professional Information
  professionalInfo: {
    currentPosition: "U.S. Representative, District 5",
    organization: "U.S. House of Representatives",
    department: "Committee on Healthcare",
    experience: "8 years in public service",
    education: [
      {
        degree: "Master of Public Policy",
        institution: "Harvard Kennedy School",
        year: "2001",
      },
      {
        degree: "Juris Doctor",
        institution: "Georgetown University Law Center",
        year: "1998",
      },
      {
        degree: "Bachelor of Arts in Political Science",
        institution: "Yale University",
        year: "1996",
      },
    ],
    certifications: [
      "Certified Public Manager (CPM)",
      "Leadership in Government Certificate",
    ],
  },

  // Social Media Summary
  socialMediaSummary: {
    totalFollowers: 415000,
    totalFollowing: 6700,
    totalPosts: 12900,
    averageEngagement: 8.5,
    platforms: [
      {
        platform: "Twitter",
        username: "@johnpol",
        followers: 125000,
        following: 2300,
        posts: 8500,
        verified: true,
        engagement: 12.3,
        growthRate: "+5.2%",
        lastActive: "2 hours ago",
        primaryContent: "Political updates, policy discussions",
        color: "#1DA1F2",
      },
      {
        platform: "Instagram",
        username: "@johnpolitician",
        followers: 89000,
        following: 1200,
        posts: 1800,
        verified: false,
        engagement: 6.8,
        growthRate: "+3.1%",
        lastActive: "5 hours ago",
        primaryContent: "Behind-the-scenes, community events",
        color: "#E4405F",
      },
      {
        platform: "Facebook",
        username: "John Politician Official",
        followers: 156000,
        following: 0,
        posts: 2100,
        verified: true,
        engagement: 9.2,
        growthRate: "+2.8%",
        lastActive: "1 hour ago",
        primaryContent: "Official announcements, community outreach",
        color: "#1877F2",
      },
      {
        platform: "LinkedIn",
        username: "John Politician",
        followers: 45000,
        following: 3200,
        posts: 500,
        verified: false,
        engagement: 7.1,
        growthRate: "+4.5%",
        lastActive: "1 day ago",
        primaryContent: "Professional updates, policy insights",
        color: "#0A66C2",
      },
    ],
  },

  // Activity Metrics
  activityMetrics: {
    postsThisWeek: 23,
    engagementThisWeek: 15600,
    reachThisWeek: 890000,
    mentionsThisWeek: 156,
    sentimentScore: 78, // Positive sentiment percentage
    influenceScore: 85, // Out of 100
    activityScore: 92, // Out of 100
  },

  // Key Achievements
  achievements: [
    {
      title: "Top Political Influencer 2024",
      description: "Ranked #15 in Political Social Media Influence",
      date: "January 2024",
      icon: Award,
    },
    {
      title: "Healthcare Reform Advocate",
      description: "Led successful bipartisan healthcare initiative",
      date: "December 2023",
      icon: Heart,
    },
    {
      title: "Community Engagement Leader",
      description: "Highest community engagement score in district",
      date: "November 2023",
      icon: Users,
    },
  ],
};

export function SummaryTab({ profile }: SummaryTabProps) {
  const {
    personalInfo,
    professionalInfo,
    socialMediaSummary,
    activityMetrics,
    achievements,
  } = mockProfileData;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Profile Summary</h3>
        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
          <ExternalLink className="h-4 w-4 mr-2" />
          Export Summary
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Personal & Professional Info */}
        <div className="lg:col-span-1 space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <User className="h-5 w-5 mr-2 text-blue-400" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center mb-6">
                <Avatar className="h-24 w-24 mx-auto mb-4">
                  <AvatarImage
                    src={personalInfo.avatar || "/placeholder.svg"}
                  />
                  <AvatarFallback className="bg-blue-600 text-white text-2xl">
                    JP
                  </AvatarFallback>
                </Avatar>
                <h4 className="text-xl font-bold text-white">
                  {personalInfo.fullName}
                </h4>
                <p className="text-slate-400">{personalInfo.displayName}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-white text-sm font-medium">Age</p>
                    <p className="text-slate-400 text-sm">
                      {personalInfo.age} years old
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-white text-sm font-medium">Location</p>
                    <p className="text-slate-400 text-sm">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-white text-sm font-medium">Email</p>
                    <p className="text-slate-400 text-sm">
                      {personalInfo.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-white text-sm font-medium">Phone</p>
                    <p className="text-slate-400 text-sm">
                      {personalInfo.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Globe className="h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-white text-sm font-medium">Website</p>
                    <a
                      href="#"
                      className="text-blue-400 text-sm hover:underline"
                    >
                      {personalInfo.website}
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Briefcase className="h-5 w-5 mr-2 text-green-400" />
                Professional Background
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Building className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-white text-sm font-medium">
                    Current Position
                  </p>
                  <p className="text-slate-400 text-sm">
                    {professionalInfo.currentPosition}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Building className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-white text-sm font-medium">Organization</p>
                  <p className="text-slate-400 text-sm">
                    {professionalInfo.organization}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Activity className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-white text-sm font-medium">Experience</p>
                  <p className="text-slate-400 text-sm">
                    {professionalInfo.experience}
                  </p>
                </div>
              </div>

              <Separator className="bg-slate-700" />

              <div>
                <h5 className="text-white font-medium mb-3 flex items-center">
                  <GraduationCap className="h-4 w-4 mr-2" />
                  Education
                </h5>
                <div className="space-y-3">
                  {professionalInfo.education.map((edu, index) => (
                    <div key={index} className="bg-slate-900 rounded-lg p-3">
                      <p className="text-white text-sm font-medium">
                        {edu.degree}
                      </p>
                      <p className="text-slate-400 text-sm">
                        {edu.institution}
                      </p>
                      <p className="text-slate-500 text-xs">{edu.year}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-white font-medium mb-3">Certifications</h5>
                <div className="space-y-2">
                  {professionalInfo.certifications.map((cert, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-slate-700 text-slate-300"
                    >
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Award className="h-5 w-5 mr-2 text-yellow-400" />
                Key Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div key={index} className="bg-slate-900 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <Icon className="h-5 w-5 text-yellow-400 mt-1" />
                      <div className="flex-1">
                        <h6 className="text-white font-medium text-sm">
                          {achievement.title}
                        </h6>
                        <p className="text-slate-400 text-sm mb-1">
                          {achievement.description}
                        </p>
                        <p className="text-slate-500 text-xs">
                          {achievement.date}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Social Media & Analytics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Social Media Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Users className="h-5 w-5 mr-2 text-purple-400" />
                Social Media Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Summary Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-slate-900 rounded-lg">
                  <p className="text-2xl font-bold text-blue-400">
                    {socialMediaSummary.totalFollowers.toLocaleString()}
                  </p>
                  <p className="text-slate-400 text-sm">Total Followers</p>
                </div>
                <div className="text-center p-4 bg-slate-900 rounded-lg">
                  <p className="text-2xl font-bold text-green-400">
                    {socialMediaSummary.totalPosts.toLocaleString()}
                  </p>
                  <p className="text-slate-400 text-sm">Total Posts</p>
                </div>
                <div className="text-center p-4 bg-slate-900 rounded-lg">
                  <p className="text-2xl font-bold text-purple-400">
                    {socialMediaSummary.averageEngagement}%
                  </p>
                  <p className="text-slate-400 text-sm">Avg. Engagement</p>
                </div>
                <div className="text-center p-4 bg-slate-900 rounded-lg">
                  <p className="text-2xl font-bold text-orange-400">
                    {socialMediaSummary.platforms.length}
                  </p>
                  <p className="text-slate-400 text-sm">Active Platforms</p>
                </div>
              </div>

              {/* Platform Details */}
              <div className="space-y-4">
                {socialMediaSummary.platforms.map((platform, index) => (
                  <div key={index} className="bg-slate-900 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: platform.color }}
                        ></div>
                        <h4 className="text-white font-medium">
                          {platform.platform}
                        </h4>
                        {platform.verified && (
                          <Verified className="h-4 w-4 text-blue-400 fill-current" />
                        )}
                        <Badge
                          variant="outline"
                          className="border-slate-600 text-slate-400"
                        >
                          {platform.username}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant="secondary"
                          className={`${
                            platform.growthRate.startsWith("+")
                              ? "bg-green-900 text-green-300"
                              : "bg-red-900 text-red-300"
                          }`}
                        >
                          {platform.growthRate}
                        </Badge>
                        <span className="text-slate-400 text-sm">
                          {platform.lastActive}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4 mb-3">
                      <div className="text-center">
                        <p className="text-white font-semibold">
                          {platform.followers.toLocaleString()}
                        </p>
                        <p className="text-slate-400 text-xs">Followers</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white font-semibold">
                          {platform.following.toLocaleString()}
                        </p>
                        <p className="text-slate-400 text-xs">Following</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white font-semibold">
                          {platform.posts.toLocaleString()}
                        </p>
                        <p className="text-slate-400 text-xs">Posts</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white font-semibold">
                          {platform.engagement}%
                        </p>
                        <p className="text-slate-400 text-xs">Engagement</p>
                      </div>
                    </div>

                    <div className="mb-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-400">Engagement Rate</span>
                        <span className="text-white">
                          {platform.engagement}%
                        </span>
                      </div>
                      <Progress
                        value={platform.engagement * 10}
                        className="h-2"
                      />
                    </div>

                    <p className="text-slate-400 text-sm">
                      <span className="font-medium">Primary Content:</span>{" "}
                      {platform.primaryContent}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Activity Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-green-400" />
                Weekly Activity Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-slate-900 rounded-lg">
                  <p className="text-2xl font-bold text-blue-400">
                    {activityMetrics.postsThisWeek}
                  </p>
                  <p className="text-slate-400 text-sm">Posts This Week</p>
                </div>
                <div className="text-center p-4 bg-slate-900 rounded-lg">
                  <p className="text-2xl font-bold text-green-400">
                    {activityMetrics.engagementThisWeek.toLocaleString()}
                  </p>
                  <p className="text-slate-400 text-sm">Total Engagement</p>
                </div>
                <div className="text-center p-4 bg-slate-900 rounded-lg">
                  <p className="text-2xl font-bold text-purple-400">
                    {(activityMetrics.reachThisWeek / 1000).toFixed(0)}K
                  </p>
                  <p className="text-slate-400 text-sm">Reach</p>
                </div>
                <div className="text-center p-4 bg-slate-900 rounded-lg">
                  <p className="text-2xl font-bold text-orange-400">
                    {activityMetrics.mentionsThisWeek}
                  </p>
                  <p className="text-slate-400 text-sm">Mentions</p>
                </div>
              </div>

              {/* Performance Scores */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-white font-medium">Sentiment Score</h5>
                    <span className="text-green-400 font-bold">
                      {activityMetrics.sentimentScore}%
                    </span>
                  </div>
                  <Progress
                    value={activityMetrics.sentimentScore}
                    className="h-2 mb-2"
                  />
                  <p className="text-slate-400 text-xs">
                    Positive sentiment in mentions
                  </p>
                </div>

                <div className="bg-slate-900 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-white font-medium">Influence Score</h5>
                    <span className="text-blue-400 font-bold">
                      {activityMetrics.influenceScore}%
                    </span>
                  </div>
                  <Progress
                    value={activityMetrics.influenceScore}
                    className="h-2 mb-2"
                  />
                  <p className="text-slate-400 text-xs">
                    Social media influence rating
                  </p>
                </div>

                <div className="bg-slate-900 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-white font-medium">Activity Score</h5>
                    <span className="text-purple-400 font-bold">
                      {activityMetrics.activityScore}%
                    </span>
                  </div>
                  <Progress
                    value={activityMetrics.activityScore}
                    className="h-2 mb-2"
                  />
                  <p className="text-slate-400 text-xs">
                    Posting frequency and consistency
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-white">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button
                  variant="outline"
                  className="border-slate-600 text-slate-300 bg-transparent"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  View Sentiment
                </Button>
                <Button
                  variant="outline"
                  className="border-slate-600 text-slate-300 bg-transparent"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  View Mentions
                </Button>
                <Button
                  variant="outline"
                  className="border-slate-600 text-slate-300 bg-transparent"
                >
                  <Share className="h-4 w-4 mr-2" />
                  Share Report
                </Button>
                <Button
                  variant="outline"
                  className="border-slate-600 text-slate-300 bg-transparent"
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Trends
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
