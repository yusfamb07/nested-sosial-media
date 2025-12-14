"use client";

import { ProfileCard } from "@/components/profiles/profile-card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

interface AffiliateProfilesTabProps {
  affiliateId: string;
  categoryId: string;
}

export function AffiliateProfilesTab({
  affiliateId,
  categoryId,
}: AffiliateProfilesTabProps) {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data for profiles
  const profiles = [
    {
      id: "1",
      fullName: "Répoeblikën",
      username: "@repoeblikan",
      platform: "Twitter",
      birthPlace: "Jakarta",
      birthDate: "1990-01-01",
      nik: "3171234567890001",
      phone: "081234567890",
      photos: [
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop",
      ],
      notes: [
        "Critical of government policies",
        "Active during election period",
      ],
      affiliation: "Social Justice Warriors (SJW)",
      category: "SJW",
    },
    {
      id: "2",
      fullName: "FATIMATUZZAHRO",
      username: "@cbyyy14",
      platform: "Instagram",
      birthPlace: "Bandung",
      birthDate: "1995-05-15",
      nik: "3273123456780002",
      phone: "081345678901",
      photos: [
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop",
      ],
      notes: ["Lifestyle influencer", "Promotes local brands"],
      affiliation: "Social Justice Warriors (SJW)",
      category: "Dinda",
    },
    {
      id: "3",
      fullName: "Eko Apan",
      username: "@ekoapan",
      platform: "Facebook",
      birthPlace: "Surabaya",
      birthDate: "1988-11-20",
      nik: "3578123456780003",
      phone: "081456789012",
      photos: [
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
      ],
      notes: ["Shares political memes", "High engagement rate"],
      affiliation: "Social Justice Warriors (SJW)",
      category: "Serang Dinda/SDC",
    },
    {
      id: "4",
      fullName: "Tukang Baso",
      username: "@reggy120366",
      platform: "Twitter",
      birthPlace: "Medan",
      birthDate: "1992-03-10",
      nik: "1271123456780004",
      phone: "081567890123",
      photos: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
      ],
      notes: ["Satirical content", "Often viral"],
      affiliation: "Social Justice Warriors (SJW)",
      category: "Serang Dinda/SDC",
    },
  ];

  const filteredProfiles = profiles.filter(
    (profile) =>
      profile.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      profile.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search profiles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card border-border"
          />
        </div>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
        {filteredProfiles.map((profile) => (
          <div key={profile.id} className="h-full">
            <ProfileCard profile={profile} categoryId={categoryId} />
          </div>
        ))}
      </div>
    </div>
  );
}
