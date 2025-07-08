"use client";

import {
  ExternalLink,
  Users,
  Calendar,
  MapPin,
  Verified,
  MessageCircle,
  Heart,
  Share,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import type { Profile } from "../folder-viewer";

interface ProfileTabProps {
  profile: Profile;
}

const mockSocialAccounts = [
  {
    platform: "Twitter",
    username: "@johnpol",
    displayName: "John Politician",
    followers: "125K",
    following: "2.3K",
    posts: "8.5K",
    verified: true,
    url: "https://twitter.com/johnpol",
    bio: "Serving the people of District 5 | Fighting for healthcare reform | Husband & Father | #Politics2024",
    location: "Washington, DC",
    website: "johnpolitician.com",
    joined: "March 2018",
    avatar: "/placeholder.svg?height=80&width=80&text=JP",
    banner: "/placeholder.svg?height=200&width=600&text=Campaign+Banner",
    recentTweet:
      "Just finished an amazing town hall meeting! Thank you to everyone who came out to discuss healthcare reform. Your voices matter! 🗳️ #HealthcareForAll",
    tweetStats: { likes: 245, retweets: 89, replies: 32 },
  },
  {
    platform: "Instagram",
    username: "@johnpolitician",
    displayName: "John Politician",
    followers: "89K",
    following: "1.2K",
    posts: "1.8K",
    verified: false,
    url: "https://instagram.com/johnpolitician",
    bio: "🏛️ Public Servant | 👨‍👩‍👧‍👦 Family First | 🌟 Making a Difference\n📍 Washington DC\n🔗 Link below 👇",
    website: "linktr.ee/johnpolitician",
    avatar: "/placeholder.svg?height=80&width=80&text=JP",
    recentPosts: [
      {
        image: "/placeholder.svg?height=300&width=300&text=Campaign+Event",
        likes: 1203,
      },
      {
        image: "/placeholder.svg?height=300&width=300&text=Family+Photo",
        likes: 856,
      },
      {
        image: "/placeholder.svg?height=300&width=300&text=Community+Work",
        likes: 742,
      },
    ],
  },
  {
    platform: "Facebook",
    username: "John Politician Official",
    displayName: "John Politician",
    followers: "156K",
    following: "0",
    posts: "2.1K",
    verified: true,
    url: "https://facebook.com/johnpolitician",
    bio: "Official page of John Politician - Your representative fighting for better healthcare, education, and economic opportunities for all.",
    location: "Washington, DC",
    website: "johnpolitician.com",
    avatar: "/placeholder.svg?height=80&width=80&text=JP",
    cover: "/placeholder.svg?height=300&width=800&text=Official+Page+Cover",
    recentPost:
      "Thank you to the 500+ volunteers who joined our community cleanup initiative this weekend! Together, we collected over 2 tons of litter and planted 100 new trees. This is what community action looks like! 🌱",
    postStats: { likes: 423, comments: 67, shares: 89 },
  },
  {
    platform: "LinkedIn",
    username: "John Politician",
    displayName: "John Politician",
    followers: "45K",
    following: "3.2K",
    posts: "456",
    verified: false,
    url: "https://linkedin.com/in/johnpolitician",
    bio: "Public Servant | Policy Advocate | Community Leader\nCommitted to creating positive change through collaborative governance and evidence-based policy solutions.",
    location: "Washington, DC Metropolitan Area",
    experience: "Representative at U.S. House of Representatives",
    education: "Harvard Kennedy School, Georgetown University Law Center",
    avatar: "/placeholder.svg?height=80&width=80&text=JP",
    banner: "/placeholder.svg?height=200&width=600&text=Professional+Banner",
    recentPost:
      "Excited to announce our new bipartisan healthcare initiative. Looking forward to working across the aisle to ensure quality healthcare access for all Americans.",
    postStats: { likes: 234, comments: 45, shares: 23 },
  },
];

export function ProfileTab({ profile }: ProfileTabProps) {
  const renderTwitterProfile = (account: any) => (
    <Card className="overflow-hidden">
      {/* Twitter Header */}
      <div className="relative">
        <img
          src={account.banner || "/placeholder.svg"}
          alt="Banner"
          className="w-full h-32 object-cover bg-blue-500"
        />
        <div className="absolute -bottom-10 left-4">
          <Avatar className="h-20 w-20 border-4 border-slate-800">
            <AvatarImage src={account.avatar || "/placeholder.svg"} />
            <AvatarFallback className="bg-blue-600 text-lg">JP</AvatarFallback>
          </Avatar>
        </div>
        <Button
          variant="outline"
          className="absolute top-4 right-4 text-white bg-blue-600 border-slate-600 hover:bg-slate-700"
        >
          <ExternalLink className="h-4 w-4 mr-2" />
          View on Twitter
        </Button>
      </div>

      <CardContent className="pt-12 pb-4">
        {/* Profile Info */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <h3 className="text-xl font-bold">{account.displayName}</h3>
            {account.verified && (
              <Verified className="h-5 w-5 text-blue-400 fill-current" />
            )}
          </div>
          <p className="text-slate-400">{account.username}</p>
          <p className="text-sm leading-relaxed">{account.bio}</p>

          <div className="flex items-center space-x-4 text-slate-400 text-sm">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {account.location}
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              Joined {account.joined}
            </div>
          </div>

          <div className="flex space-x-6 text-sm">
            <div>
              <span className="font-semibold">{account.following}</span>
              <span className="text-slate-400 ml-1">Following</span>
            </div>
            <div>
              <span className="font-semibold">{account.followers}</span>
              <span className="text-slate-400 ml-1">Followers</span>
            </div>
          </div>
        </div>

        <Separator className="my-4 bg-accent dark:bg-slate-700" />

        {/* Recent Tweet */}
        <div className="space-y-3">
          <h4 className="font-medium">Latest Tweet</h4>
          <div className="bg-accent dark:bg-slate-700 rounded-lg p-4">
            <p className="text-sm mb-3">{account.recentTweet}</p>
            <div className="flex items-center space-x-6 text-slate-400">
              <div className="flex items-center space-x-1 hover:text-blue-400 cursor-pointer">
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm">{account.tweetStats.replies}</span>
              </div>
              <div className="flex items-center space-x-1 hover:text-green-400 cursor-pointer">
                <Share className="h-4 w-4" />
                <span className="text-sm">{account.tweetStats.retweets}</span>
              </div>
              <div className="flex items-center space-x-1 hover:text-red-400 cursor-pointer">
                <Heart className="h-4 w-4" />
                <span className="text-sm">{account.tweetStats.likes}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderInstagramProfile = (account: any) => (
    <Card>
      <CardContent className="p-6">
        {/* Instagram Header */}
        <div className="flex items-start space-x-6 mb-6">
          <Avatar className="h-20 w-20">
            <AvatarImage src={account.avatar || "/placeholder.svg"} />
            <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-lg">
              JP
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-3">
              <h3 className="text-xl font-semibold ">{account.username}</h3>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-600  bg-transparent"
              >
                Follow
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-600  bg-transparent"
              >
                Message
              </Button>
            </div>

            <div className="flex space-x-8 mb-4">
              <div className="text-center">
                <div className="font-semibold">{account.posts}</div>
                <div className="text-slate-400 text-sm">posts</div>
              </div>
              <div className="text-center">
                <div className="font-semibold">{account.followers}</div>
                <div className="text-slate-400 text-sm">followers</div>
              </div>
              <div className="text-center">
                <div className="font-semibold">{account.following}</div>
                <div className="text-slate-400 text-sm">following</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mb-6">
          <h4 className="font-medium mb-1">{account.displayName}</h4>
          <p className="text-sm whitespace-pre-line leading-relaxed">
            {account.bio}
          </p>
          {account.website && (
            <a href="#" className="text-blue-400 text-sm hover:underline">
              {account.website}
            </a>
          )}
        </div>

        <Separator className="my-4 bg-accent dark:bg-slate-700" />

        {/* Recent Posts Grid */}
        <div>
          <h4 className="font-medium mb-4">Recent Posts</h4>
          <div className="grid grid-cols-3 gap-1">
            {account.recentPosts?.map((post: any, index: number) => (
              <div
                key={index}
                className="relative aspect-square group cursor-pointer"
              >
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={`Post ${index + 1}`}
                  className="w-full h-full object-cover rounded"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="flex items-center text-white">
                    <Heart className="h-4 w-4 mr-1" />
                    <span className="text-sm font-medium">{post.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderFacebookProfile = (account: any) => (
    <Card className="overflow-hidden">
      {/* Facebook Cover */}
      <div className="relative">
        <img
          src={account.cover || "/placeholder.svg"}
          alt="Cover"
          className="w-full h-40 object-cover bg-blue-600"
        />
        <div className="absolute -bottom-6 left-6">
          <Avatar className="h-24 w-24 border-4 border-slate-800">
            <AvatarImage src={account.avatar || "/placeholder.svg"} />
            <AvatarFallback className="bg-blue-600 text-xl">JP</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <CardContent className="pt-8 pb-4">
        {/* Profile Info */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-2xl font-bold ">{account.displayName}</h3>
                {account.verified && (
                  <Verified className="h-6 w-6 text-blue-400 fill-current" />
                )}
              </div>
              <p className="text-slate-400 text-sm">
                {account.followers} followers
              </p>
            </div>
            <div className="flex space-x-2">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Users className="h-4 w-4 mr-2" />
                Follow
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-600  bg-transparent"
              >
                Message
              </Button>
            </div>
          </div>

          <p className="text-sm leading-relaxed">{account.bio}</p>

          <div className="flex items-center space-x-4 text-slate-400 text-sm">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {account.location}
            </div>
            {account.website && (
              <a href="#" className="text-blue-400 hover:underline">
                {account.website}
              </a>
            )}
          </div>
        </div>

        <Separator className="my-6 bg-accent dark:bg-slate-700" />

        {/* Recent Post */}
        <div className="space-y-4">
          <h4 className="font-medium">Latest Post</h4>
          <div className="bg-accent dark:bg-slate-700 rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={account.avatar || "/placeholder.svg"} />
                <AvatarFallback className="bg-blue-600 text-sm">
                  JP
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">{account.displayName}</p>
                <p className="text-slate-400 text-xs">2 hours ago</p>
              </div>
            </div>
            <p className="text-sm mb-4">{account.recentPost}</p>

            <Separator className="my-3 bg-accent dark:bg-slate-700" />

            <div className="flex items-center justify-between text-slate-400">
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-1 hover:text-blue-400">
                  <Heart className="h-4 w-4" />
                  <span className="text-sm">{account.postStats.likes}</span>
                </button>
                <button className="flex items-center space-x-1 hover:text-blue-400">
                  <MessageCircle className="h-4 w-4" />
                  <span className="text-sm">{account.postStats.comments}</span>
                </button>
                <button className="flex items-center space-x-1 hover:text-blue-400">
                  <Share className="h-4 w-4" />
                  <span className="text-sm">{account.postStats.shares}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderLinkedInProfile = (account: any) => (
    <Card className="overflow-hidden">
      {/* LinkedIn Banner */}
      <div className="relative">
        <img
          src={account.banner || "/placeholder.svg"}
          alt="Banner"
          className="w-full h-32 object-cover bg-blue-700"
        />
        <div className="absolute -bottom-12 left-6">
          <Avatar className="h-24 w-24 border-4 border-slate-800">
            <AvatarImage src={account.avatar || "/placeholder.svg"} />
            <AvatarFallback className="bg-blue-700 text-xl">JP</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <CardContent className="pt-16 pb-4">
        {/* Profile Info */}
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-2xl font-bold ">{account.displayName}</h3>
              <p className=" text-lg mb-2">{account.experience}</p>
              <p className="text-slate-400 text-sm mb-2">{account.location}</p>
              <p className="text-blue-400 text-sm font-medium">
                {account.followers} followers • {account.following} connections
              </p>
            </div>
            <div className="flex space-x-2">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                Connect
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-600  bg-transparent"
              >
                Message
              </Button>
            </div>
          </div>

          <Separator className="bg-accent dark:bg-slate-700" />

          {/* About */}
          <div>
            <h4 className="font-semibold mb-2">About</h4>
            <p className=" text-sm leading-relaxed">{account.bio}</p>
          </div>

          <Separator className="bg-accent dark:bg-slate-700" />

          {/* Experience & Education */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Experience</h4>
              <p className=" text-sm">{account.experience}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Education</h4>
              <p className=" text-sm">{account.education}</p>
            </div>
          </div>

          <Separator className="bg-accent dark:bg-slate-700" />

          {/* Recent Activity */}
          <div>
            <h4 className="font-semibold mb-3">Recent Activity</h4>
            <div className="bg-accent dark:bg-slate-700 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={account.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-blue-700 text-sm">
                    JP
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-sm">{account.displayName}</p>
                  <p className="text-slate-400 text-xs">1 day ago</p>
                </div>
              </div>
              <p className=" text-sm mb-4">{account.recentPost}</p>

              <div className="flex items-center space-x-4 text-slate-400">
                <button className="flex items-center space-x-1 hover:text-blue-400">
                  <Heart className="h-4 w-4" />
                  <span className="text-sm">{account.postStats.likes}</span>
                </button>
                <button className="flex items-center space-x-1 hover:text-blue-400">
                  <MessageCircle className="h-4 w-4" />
                  <span className="text-sm">{account.postStats.comments}</span>
                </button>
                <button className="flex items-center space-x-1 hover:text-blue-400">
                  <Share className="h-4 w-4" />
                  <span className="text-sm">{account.postStats.shares}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Social Media Profiles
          </h2>
          <p className="text-muted-foreground">
            Collected profile from social media platforms
          </p>
        </div>
        <Badge
          variant="secondary"
          className="bg-accent text-whitedark:bg-slate-700 "
        >
          {mockSocialAccounts.length} Platforms
        </Badge>
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-6">
          {mockSocialAccounts.map((account, index) => (
            <div key={index}>
              {account.platform === "Twitter" && renderTwitterProfile(account)}
              {account.platform === "Instagram" &&
                renderInstagramProfile(account)}
              {account.platform === "Facebook" &&
                renderFacebookProfile(account)}
              {account.platform === "LinkedIn" &&
                renderLinkedInProfile(account)}
            </div>
          ))}
        </div>
      </div>

      {/* Profile Summary */}
      {/* <Card>
        <CardHeader>
          <CardTitle className="text-white">Cross-Platform Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-accent dark:bg-slate-700 rounded-lg">
              <p className="text-2xl font-bold text-blue-400">415K</p>
              <p className="text-slate-400 text-sm">Total Followers</p>
            </div>
            <div className="text-center p-4 bg-accent dark:bg-slate-700 rounded-lg">
              <p className="text-2xl font-bold text-green-400">12.9K</p>
              <p className="text-slate-400 text-sm">Total Posts</p>
            </div>
            <div className="text-center p-4 bg-accent dark:bg-slate-700 rounded-lg">
              <p className="text-2xl font-bold text-purple-400">8.5%</p>
              <p className="text-slate-400 text-sm">Avg. Engagement</p>
            </div>
            <div className="text-center p-4 bg-accent dark:bg-slate-700 rounded-lg">
              <p className="text-2xl font-bold text-orange-400">4</p>
              <p className="text-slate-400 text-sm">Active Platforms</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Users className="h-5 w-5 text-slate-400" />
            <div>
              <p className="font-medium">Cross-Platform Reach</p>
              <p className="text-slate-400 text-sm">
                Combined audience across all social media platforms
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Calendar className="h-5 w-5 text-slate-400" />
            <div>
              <p className="font-medium">Account Activity</p>
              <p className="text-slate-400 text-sm">
                Most active on Twitter and Facebook, regular posting schedule
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <MapPin className="h-5 w-5 text-slate-400" />
            <div>
              <p className="font-medium">Geographic Focus</p>
              <p className="text-slate-400 text-sm">
                Primary audience located in Washington DC and surrounding areas
              </p>
            </div>
          </div>
        </CardContent>
      </Card> */}
    </div>
  );
}
