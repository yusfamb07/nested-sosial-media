"use client";

import { use, useState } from "react";

import { ProfileCard } from "@/components/profiles/profile-card";
import { PaginationControl } from "@/components/ui/pagination-control";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock data
const mockProfiles = [
  {
    id: "1",
    fullName: "Budi Santoso",
    username: "@budisantoso",
    platform: "Twitter",
    birthPlace: "Jakarta",
    birthDate: "12 Jan 1985",
    nik: "3171234567890001",
    phone: "081234567890",
    photos: [
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Aktif menyuarakan isu lingkungan", "Sering retweet akun NGO"],
    affiliation: "Green Peace Indonesia",
    category: "Activist",
  },
  {
    id: "2",
    fullName: "Siti Aminah",
    username: "@siti.aminah",
    platform: "Instagram",
    birthPlace: "Bandung",
    birthDate: "23 Mar 1990",
    nik: "3273123456780002",
    phone: "081345678901",
    photos: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Influencer lifestyle", "Endorser produk kecantikan"],
    affiliation: "Beauty Vlogger Community",
    category: "Influencer",
  },
  {
    id: "3",
    fullName: "Rahmat Hidayat",
    username: "@rahmathidayat",
    platform: "Facebook",
    birthPlace: "Surabaya",
    birthDate: "05 Jul 1978",
    nik: "3578123456780003",
    phone: "081456789012",
    photos: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Admin grup komunitas lokal", "Sering share berita politik"],
    affiliation: "Komunitas Warga Surabaya",
    category: "Community Leader",
  },
  {
    id: "4",
    fullName: "Dewi Lestari",
    username: "@dewilestari",
    platform: "TikTok",
    birthPlace: "Yogyakarta",
    birthDate: "15 Sep 1995",
    nik: "3471123456780004",
    phone: "081567890123",
    photos: [
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Konten kreator edukasi", "Fokus pada literasi digital"],
    affiliation: "EduCreators ID",
    category: "Content Creator",
  },
  {
    id: "5",
    fullName: "Andi Wijaya",
    username: "@andiwijaya",
    platform: "LinkedIn",
    birthPlace: "Medan",
    birthDate: "30 Nov 1982",
    nik: "1271123456780005",
    phone: "081678901234",
    photos: [
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Professional networker", "Sering posting lowongan kerja"],
    affiliation: "HR Professionals Indonesia",
    category: "Professional",
  },
  {
    id: "6",
    fullName: "Maya Putri",
    username: "@mayaputri",
    platform: "Instagram",
    birthPlace: "Bali",
    birthDate: "10 Feb 1992",
    nik: "5171123456780006",
    phone: "081789012345",
    photos: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Travel blogger", "Promosi pariwisata lokal"],
    affiliation: "Bali Tourism Board",
    category: "Travel Influencer",
  },
  {
    id: "7",
    fullName: "Eko Prasetyo",
    username: "@ekoprasetyo",
    platform: "Twitter",
    birthPlace: "Semarang",
    birthDate: "18 Aug 1988",
    nik: "3374123456780007",
    phone: "081890123456",
    photos: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Pengamat sepak bola", "Sering live tweet pertandingan"],
    affiliation: "Supporter Club Indonesia",
    category: "Sports Enthusiast",
  },
  {
    id: "8",
    fullName: "Nina Marlina",
    username: "@ninamarlina",
    platform: "Facebook",
    birthPlace: "Makassar",
    birthDate: "25 Dec 1980",
    nik: "7371123456780008",
    phone: "081901234567",
    photos: [
      "https://images.unsplash.com/photo-1554151228-14d9def656ec?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Ibu rumah tangga", "Aktif di grup resep masakan"],
    affiliation: "Komunitas Ibu Cerdas",
    category: "General User",
  },
  {
    id: "9",
    fullName: "Reza Rahardian",
    username: "@rezarahardian",
    platform: "YouTube",
    birthPlace: "Jakarta",
    birthDate: "05 Mar 1987",
    nik: "3174123456780009",
    phone: "081012345678",
    photos: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Tech reviewer", "Unboxing gadget terbaru"],
    affiliation: "Gadget Review Indonesia",
    category: "Tech Reviewer",
  },
  {
    id: "10",
    fullName: "Lina Susanti",
    username: "@linasusanti",
    platform: "TikTok",
    birthPlace: "Palembang",
    birthDate: "12 Apr 1998",
    nik: "1671123456780010",
    phone: "081123456789",
    photos: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Dance cover artist", "Mengikuti tren viral"],
    affiliation: "K-Pop Fans Indonesia",
    category: "Entertainer",
  },
  {
    id: "11",
    fullName: "Dimas Anggara",
    username: "@dimasanggara",
    platform: "Instagram",
    birthPlace: "Bogor",
    birthDate: "20 Jun 1993",
    nik: "3271123456780011",
    phone: "081234567891",
    photos: [
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Fotografer landscape", "Sharing tips fotografi"],
    affiliation: "Komunitas Fotografi Bogor",
    category: "Photographer",
  },
  {
    id: "12",
    fullName: "Sarah Wijaya",
    username: "@sarahwijaya",
    platform: "LinkedIn",
    birthPlace: "Depok",
    birthDate: "14 Feb 1989",
    nik: "3276123456780012",
    phone: "081345678912",
    photos: [
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&auto=format&fit=crop&q=60",
    ],
    notes: ["Marketing consultant", "Sharing strategi bisnis"],
    affiliation: "Marketing Association",
    category: "Consultant",
  },
];

const ITEMS_PER_PAGE = 6;

// ... (keep mockProfiles and ITEMS_PER_PAGE as is)

// ... (keep mockProfiles and ITEMS_PER_PAGE as is)

export default function ProfilesPage({
  params,
}: {
  params: Promise<{ category_id: string }>;
}) {
  const { category_id } = use(params);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAffiliate, setSelectedAffiliate] = useState<string>("all");

  // Get unique affiliations
  const affiliations = Array.from(
    new Set(mockProfiles.map((p) => p.affiliation))
  ).sort();

  // Filter profiles based on search query and affiliate
  const filteredProfiles = mockProfiles.filter((profile) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      profile.fullName.toLowerCase().includes(query) ||
      profile.username.toLowerCase().includes(query) ||
      profile.platform.toLowerCase().includes(query);

    const matchesAffiliate =
      selectedAffiliate === "all" || profile.affiliation === selectedAffiliate;

    return matchesSearch && matchesAffiliate;
  });

  const totalPages = Math.ceil(filteredProfiles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProfiles = filteredProfiles.slice(startIndex, endIndex);

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Profiles
          </h2>
          <p className="text-muted-foreground">
            Profile listing for {category_id.replace(/-/g, " ")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Affiliate Filter */}
          <Select
            value={selectedAffiliate}
            onValueChange={(value) => {
              setSelectedAffiliate(value);
              setCurrentPage(1);
            }}
          >
            <SelectTrigger className="w-full sm:w-[200px] bg-card border-border">
              <SelectValue placeholder="Filter by Affiliate" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Affiliates</SelectItem>
              {affiliations.map((affiliate) => (
                <SelectItem key={affiliate} value={affiliate}>
                  {affiliate}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search profiles..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1); // Reset to first page on search
              }}
              className="pl-9 bg-card border-border"
            />
          </div>
        </div>
      </div>

      {/* Profile Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {currentProfiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            profile={profile}
            categoryId={category_id}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 0 && (
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {filteredProfiles.length === 0 ? 0 : startIndex + 1}
            </span>
            -
            <span className="font-medium text-foreground">
              {Math.min(endIndex, filteredProfiles.length)}
            </span>{" "}
            of{" "}
            <span className="font-medium text-foreground">
              {filteredProfiles.length}
            </span>{" "}
            profiles
          </p>

          <PaginationControl
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            className="w-auto mx-0 justify-end"
          />
        </div>
      )}
    </div>
  );
}
