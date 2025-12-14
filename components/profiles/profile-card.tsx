"use client";

import {
  User,
  Calendar,
  CreditCard,
  Phone,
  Building2,
  Tag,
  Twitter,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Video,
} from "lucide-react";
import Link from "next/link";

interface ProfileCardProps {
  profile: {
    id: string;
    fullName: string;
    username: string;
    platform: string;
    birthPlace: string;
    birthDate: string;
    nik: string;
    phone: string;
    photos: string[];
    notes: string[];
    affiliation: string;
    category: string;
  };
  categoryId: string;
}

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

export function ProfileCard({ profile, categoryId }: ProfileCardProps) {
  const platformConfig = getPlatformConfig(profile.platform);
  const PlatformIcon = platformConfig.icon;

  return (
    <Link href={`/${categoryId}/profiles/${profile.id}`}>
      <div className="group relative bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg hover:border-blue-500 transition-all duration-300 cursor-pointer h-full flex flex-col">
        {/* Top Banner/Header Area */}
        <div className="relative h-24 bg-accent/50 p-4">
          <div className="absolute top-3 right-3">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-sm shadow-sm border ${platformConfig.bg} ${platformConfig.color} ${platformConfig.border}`}
            >
              <PlatformIcon className="h-3.5 w-3.5" />
              {profile.platform}
            </span>
          </div>
        </div>

        {/* Profile Info Section */}
        <div className="px-5 pb-5 flex-1 flex flex-col">
          {/* Avatar & Name */}
          <div className="relative -mt-12 mb-3">
            <div className="w-20 h-20 rounded-xl overflow-hidden border-4 border-card shadow-md bg-muted">
              {profile.photos[0] ? (
                <img
                  src={profile.photos[0]}
                  alt={profile.fullName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="h-8 w-8 text-muted-foreground" />
                </div>
              )}
            </div>
            <div className="mt-3">
              <h3 className="text-lg font-bold text-foreground truncate group-hover:text-primary transition-colors">
                {profile.fullName}
              </h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <span className="font-medium text-primary/80">
                  {profile.username}
                </span>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 gap-2.5 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-md bg-primary/5 text-primary/70">
                <Calendar className="h-3.5 w-3.5" />
              </div>
              <span className="truncate text-xs">
                {profile.birthPlace}, {profile.birthDate}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-md bg-primary/5 text-primary/70">
                <CreditCard className="h-3.5 w-3.5" />
              </div>
              <span className="truncate font-mono text-xs">{profile.nik}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-md bg-primary/5 text-primary/70">
                <Phone className="h-3.5 w-3.5" />
              </div>
              <span className="truncate text-xs">{profile.phone}</span>
            </div>
          </div>

          {/* Notes Section */}
          <div className="mt-auto">
            <div className="bg-muted/30 rounded-lg p-3 border border-border/50">
              <p className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-primary"></span>
                Notes ({profile.notes.length})
              </p>
              <div className="space-y-1.5 max-h-20 overflow-y-auto custom-scrollbar">
                {profile.notes.map((note, index) => (
                  <p
                    key={index}
                    className="text-xs text-muted-foreground/80 leading-relaxed line-clamp-1 pl-2 border-l-2 border-primary/20"
                  >
                    {note}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Badges */}
          <div className="mt-4 pt-4 border-t border-border flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 text-pink-500 font-medium">
                <Building2 className="h-3.5 w-3.5" />
                <span
                  className="truncate max-w-[120px]"
                  title={profile.affiliation}
                >
                  {profile.affiliation}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-blue-500 font-medium">
                <Tag className="h-3.5 w-3.5" />
                <span
                  className="truncate max-w-[100px]"
                  title={profile.category}
                >
                  {profile.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
