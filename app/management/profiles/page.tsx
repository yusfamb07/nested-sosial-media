"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { ProfileCard } from "@/components/profiles/profile-card";
import { AddRecordDialog } from "@/components/profiles/add-record-dialog";
import { PaginationControl } from "@/components/ui/pagination-control";
import { Input } from "@/components/ui/input";
import { Search, User } from "lucide-react";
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
    fullName: "JEFRY AGUSTINUS ALEXANDER",
    username: "jefxander19",
    platform: "Twitter",
    birthPlace: "MEDAN",
    birthDate: "19-08-1991",
    nik: "3671131908910002",
    phone: "-",
    photos: [],
    notes: [
      "ALAMAT: JL. KH. WAHID HASYIM / 13, RT003/RW004, CIPADU JAYA, LARANGAN, KOTA TANGERANG, BANTEN",
      "NO TLP: 628387229624 (Terdaftar di Gopay, DANA dan OVO)",
      "DATA BPJS NO JKN: 0002154353815",
    ],
    affiliation: "Government",
    category: "SERANG PRESIDEN",
  },
  {
    id: "2",
    fullName: "AHMAD TAUFIQ",
    username: "addtaufiq",
    platform: "Twitter",
    birthPlace: "MAGELANG",
    birthDate: "05-09-1974",
    nik: "3173020509741002",
    phone: "-",
    photos: [],
    notes: [
      "ALAMAT: WIDUSARI KIDUL, RT001/RW004, WIDUSARI, MAGELANG, JAWA TENGAH",
      "NO TLP: 6281394325570 (Terdaftar di Gopay, OVO dan LINKAJA)",
      "DATA BPJS NO JKN: 0001256096801",
    ],
    affiliation: "Political Party",
    category: "SERANG PRESIDEN",
  },
  {
    id: "3",
    fullName: "AULYA ZAHRA SALSABILA H...",
    username: "zaraucariaceae",
    platform: "Twitter",
    birthPlace: "TEMANGGUNG",
    birthDate: "21-02-2004",
    nik: "3216116102040006",
    phone: "-",
    photos: [],
    notes: [
      "ALAMAT: JL CANDIREJO 8 YK/07 G ASRI, RT006/RW004, JATIREJO, CIKARANG TIMUR, BEKASI, JAWA BARAT",
      "NO TLP: 083815168240 (TERDAFTAR SHOPEEPAY, DANA, OVO DAN GOPAY)",
      "DATA BPJS NO KARTU: 0002942126436",
    ],
    affiliation: "Media",
    category: "SERANG PRESIDEN",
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
];

const ITEMS_PER_PAGE = 8;

export default function ProfilesManagementPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAffiliate, setSelectedAffiliate] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Get unique affiliations
  const affiliations = Array.from(
    new Set(mockProfiles.map((p) => p.affiliation))
  ).sort();

  // Get unique categories
  const categories = Array.from(
    new Set(mockProfiles.map((p) => p.category))
  ).sort();

  // Filter profiles based on search query, affiliate, and category
  const filteredProfiles = mockProfiles.filter((profile) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      profile.fullName.toLowerCase().includes(query) ||
      profile.username.toLowerCase().includes(query) ||
      profile.platform.toLowerCase().includes(query);

    const matchesAffiliate =
      selectedAffiliate === "all" || profile.affiliation === selectedAffiliate;

    const matchesCategory =
      selectedCategory === "all" || profile.category === selectedCategory;

    return matchesSearch && matchesAffiliate && matchesCategory;
  });

  const totalPages = Math.ceil(filteredProfiles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProfiles = filteredProfiles.slice(startIndex, endIndex);

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <User className="h-8 w-8 text-green-400" />
              Manage Profiles
            </h2>
            <p className="text-muted-foreground">
              Global profile management and analytics
            </p>
          </div>
          <AddRecordDialog />
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-3 w-full justify-between">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search profiles..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1); // Reset to first page on search
              }}
              className="pl-9 w-full bg-card border-border"
            />
          </div>

          <div className="flex gap-2">
            {/* Category Filter */}
            <Select
              value={selectedCategory}
              onValueChange={(value) => {
                setSelectedCategory(value);
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className="w-full sm:w-[200px] bg-card border-border">
                <SelectValue placeholder="Filter by Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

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
          </div>
        </div>

        {/* Profile Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentProfiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              categoryId="management"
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
    </AppLayout>
  );
}
