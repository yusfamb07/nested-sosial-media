"use client";

import { ExternalLink, Users, Calendar, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Profile } from "../folder-viewer";

interface ProfileTabProps {
  profile: Profile;
}

const mockSocialAccounts = [
  {
    platform: "Twitter",
    username: "@johnpol",
    followers: "125K",
    following: "2.3K",
    posts: "8.5K",
    verified: true,
    url: "https://twitter.com/johnpol",
  },
  {
    platform: "Instagram",
    username: "@johnpolitician",
    followers: "89K",
    following: "1.2K",
    posts: "1.8K",
    verified: false,
    url: "https://instagram.com/johnpolitician",
  },
  {
    platform: "Facebook",
    username: "John Politician Official",
    followers: "156K",
    following: "0",
    posts: "2.1K",
    verified: true,
    url: "https://facebook.com/johnpolitician",
  },
  {
    platform: "LinkedIn",
    username: "John Politician",
    followers: "45K",
    following: "3.2K",
    posts: "456",
    verified: false,
    url: "https://linkedin.com/in/johnpolitician",
  },
];

export function ProfileTab({ profile }: ProfileTabProps) {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">
          Social Media Accounts
        </h3>
        <Badge variant="secondary" className="bg-slate-700 text-slate-300">
          {mockSocialAccounts.length} Platforms
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockSocialAccounts.map((account, index) => (
          <Card key={index}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={`/placeholder.svg?height=40&width=40&text=${account.platform[0]}`}
                    />
                    <AvatarFallback className="bg-blue-600 text-white">
                      {account.platform[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-white">
                      {account.platform}
                    </h4>
                    <p className="text-slate-400 text-sm">{account.username}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {account.verified && (
                    <Badge
                      variant="secondary"
                      className="bg-blue-900 text-blue-300 text-xs"
                    >
                      Verified
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-slate-400 hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-lg font-semibold text-white">
                    {account.followers}
                  </p>
                  <p className="text-slate-400 text-xs">Followers</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">
                    {account.following}
                  </p>
                  <p className="text-slate-400 text-xs">Following</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">
                    {account.posts}
                  </p>
                  <p className="text-slate-400 text-xs">Posts</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Profile Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-white">Profile Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-3">
            <Users className="h-5 w-5 text-slate-400" />
            <div>
              <p className="text-white font-medium">Total Reach</p>
              <p className="text-slate-400 text-sm">
                415K combined followers across all platforms
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Calendar className="h-5 w-5 text-slate-400" />
            <div>
              <p className="text-white font-medium">Account Age</p>
              <p className="text-slate-400 text-sm">
                Oldest account created in 2018
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <MapPin className="h-5 w-5 text-slate-400" />
            <div>
              <p className="text-white font-medium">Primary Location</p>
              <p className="text-slate-400 text-sm">
                Washington DC, United States
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
