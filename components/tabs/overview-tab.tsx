"use client";

import {
  User,
  MapPin,
  Calendar,
  Mail,
  Phone,
  Globe,
  Building,
  Briefcase,
  GraduationCap,
  Award,
  Heart,
  Users,
  ExternalLink,
  ArrowRight,
  Image as ImageIcon,
  StickyNote,
  CreditCard,
  Hash,
  Share2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";

interface OverviewTabProps {
  profile: any;
}

// Mock data for overview (combining summary and other info)
const mockOverviewData = {
  personalInfo: {
    fullName: "John Michael Politician",
    category: "Serang Dinda/SDC",
    gender: "Perempuan",
    maritalStatus: "BELUM KAWIN",
    address:
      "KP.KROYA INDAH, RT008/RW002, KASUNYATAN, KASEMEN, KOTA SERANG, BANTEN",
    phone: "+62 812-3456-7890",
    email: "john.doe@example.com",
  },
  affiliations: [
    {
      name: "SJW",
      icon: Building,
      color: "text-orange-500",
    },
  ],
  socialLinks: [
    {
      platform: "TikTok",
      url: "https://www.tiktok.com/@cbyyy14/",
      username: "@cbyyy14",
      icon: Share2,
      color: "text-black dark:text-white",
    },
    {
      platform: "Instagram",
      url: "https://www.instagram.com/cbyyy14/",
      username: "@cbyyy14",
      icon: Share2,
      color: "text-pink-500",
    },
  ],
  assets: [
    {
      type: "image",
      url: "/placeholder.svg?height=200&width=200",
      date: "12/11/2025",
      name: "WhatsApp Image...",
    },
    {
      type: "image",
      url: "/placeholder.svg?height=200&width=200",
      date: "12/11/2025",
      name: "WhatsApp Image...",
    },
    {
      type: "image",
      url: "/placeholder.svg?height=200&width=200",
      date: "12/11/2025",
      name: "WhatsApp Image...",
    },
  ],
  notes: [
    {
      id: 1,
      content:
        "Subject is a known activist in the Serang area. Often participates in local demonstrations regarding environmental issues.",
      date: "2024-01-15",
      author: "Analyst A",
    },
    {
      id: 2,
      content:
        "Linked to several NGOs focusing on women's rights. Main influence appears to be on Instagram and TikTok.",
      date: "2024-02-20",
      author: "Analyst B",
    },
  ],
};

export function OverviewTab({ profile }: OverviewTabProps) {
  const { personalInfo, affiliations, socialLinks, assets, notes } =
    mockOverviewData;

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Personal & Contact Info */}
        <div className="space-y-6">
          {/* Personal Information */}
          <Card className="overflow-hidden border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="bg-muted/30 pb-3">
              <CardTitle className="flex items-center text-base font-semibold">
                <CreditCard className="h-4 w-4 mr-2 text-primary" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="flex justify-between items-center border-b border-border/50 pb-2 last:border-0 last:pb-0">
                <span className="text-sm text-muted-foreground">Category</span>
                <Badge
                  variant="outline"
                  className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
                >
                  {personalInfo.category}
                </Badge>
              </div>
              <div className="flex justify-between items-center border-b border-border/50 pb-2 last:border-0 last:pb-0">
                <span className="text-sm text-muted-foreground">Gender</span>
                <span className="text-sm font-medium">
                  {personalInfo.gender}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-border/50 pb-2 last:border-0 last:pb-0">
                <span className="text-sm text-muted-foreground">
                  Marital Status
                </span>
                <span className="text-sm font-medium">
                  {personalInfo.maritalStatus}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="overflow-hidden border-l-4 border-l-green-500 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="bg-muted/30 pb-3">
              <CardTitle className="flex items-center text-base font-semibold">
                <Phone className="h-4 w-4 mr-2 text-green-500" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                <p className="text-sm leading-relaxed text-foreground/90">
                  {personalInfo.address}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                <p className="text-sm font-medium">{personalInfo.phone}</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                <p className="text-sm font-medium">{personalInfo.email}</p>
              </div>
            </CardContent>
          </Card>

          {/* Identity Information */}
          <Card className="overflow-hidden border-l-4 border-l-purple-500 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="bg-muted/30 pb-3">
              <CardTitle className="flex items-center text-base font-semibold">
                <Hash className="h-4 w-4 mr-2 text-purple-500" />
                Identity Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex flex-col items-center justify-center py-6 text-center space-y-2 bg-muted/20 rounded-lg border border-dashed border-border">
                <User className="h-8 w-8 text-muted-foreground/50" />
                <p className="text-muted-foreground text-sm">
                  No identity information available
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card className="overflow-hidden border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="bg-muted/30 pb-3">
              <CardTitle className="flex items-center text-base font-semibold">
                <Globe className="h-4 w-4 mr-2 text-blue-500" />
                Social Links
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              {socialLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 rounded-md hover:bg-muted transition-colors group"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div
                      className={`p-1.5 rounded-full bg-muted group-hover:bg-background transition-colors`}
                    >
                      <link.icon className={`h-4 w-4 ${link.color}`} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium truncate">
                        {link.platform}
                      </span>
                      <span className="text-xs text-muted-foreground truncate">
                        {link.username}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Affiliations, Notes, Assets */}
        <div className="lg:col-span-2 space-y-6">
          {/* Affiliations */}
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-lg">
                <Building className="h-5 w-5 mr-2 text-orange-500" />
                Affiliations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {affiliations.map((aff, index) => (
                  <div
                    key={index}
                    className="flex items-center px-3 py-2 border rounded-lg bg-card hover:bg-accent/50 transition-all hover:border-orange-500/30 group"
                  >
                    <div className="h-8 w-8 rounded-full bg-orange-500/10 flex items-center justify-center mr-3 group-hover:bg-orange-500/20 transition-colors">
                      <aff.icon className={`h-4 w-4 ${aff.color}`} />
                    </div>
                    <span className="font-semibold text-sm">{aff.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Notes Section - NEW */}
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="flex items-center text-lg">
                <StickyNote className="h-5 w-5 mr-2 text-yellow-500" />
                Notes
              </CardTitle>
              <Button variant="outline" size="sm" className="h-8">
                Add Note
              </Button>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[200px] pr-4">
                <ul className="space-y-3 list-disc pl-4">
                  {notes.map((note) => (
                    <li
                      key={note.id}
                      className="text-sm text-foreground/90 leading-relaxed marker:text-yellow-500"
                    >
                      <span className="font-medium text-foreground">
                        {note.content}
                      </span>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span className="font-medium text-yellow-600/80 dark:text-yellow-500/80">
                          — {note.author}
                        </span>
                        <span>•</span>
                        <span>{note.date}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Profile Assets */}
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="flex items-center text-lg">
                <ImageIcon className="h-5 w-5 mr-2 text-blue-500" />
                Profile Assets
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-500 hover:text-blue-600 hover:bg-blue-500/10"
              >
                View All <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {assets.map((asset, index) => (
                  <div
                    key={index}
                    className="group relative border rounded-xl overflow-hidden bg-muted/20 hover:border-blue-500/30 transition-all"
                  >
                    <div className="p-3 border-b bg-muted/30 flex items-center gap-2">
                      <ImageIcon className="h-4 w-4 text-blue-500" />
                      <span className="text-xs font-medium truncate">
                        {asset.name}
                      </span>
                    </div>
                    <div className="aspect-square relative bg-black/5 dark:bg-white/5 overflow-hidden">
                      <img
                        src={asset.url}
                        alt={asset.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                    </div>
                    <div className="p-2 text-right bg-card/50">
                      <span className="text-[10px] text-muted-foreground">
                        {asset.date}
                      </span>
                    </div>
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
