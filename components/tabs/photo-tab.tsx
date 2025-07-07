"use client"

import { useState } from "react"
import { Grid, List, Download, Eye, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import type { Profile } from "../folder-viewer"

interface PhotoTabProps {
  profile: Profile
}

const mockPhotos = [
  {
    id: "1",
    url: "/placeholder.svg?height=300&width=300&text=Campaign+Event",
    platform: "Instagram",
    date: "2024-01-20",
    caption: "Great turnout at our community event!",
    likes: 245,
    comments: 32,
  },
  {
    id: "2",
    url: "/placeholder.svg?height=300&width=300&text=Behind+Scenes",
    platform: "Twitter",
    date: "2024-01-19",
    caption: "Behind the scenes of our latest campaign video",
    likes: 189,
    comments: 24,
  },
  {
    id: "3",
    url: "/placeholder.svg?height=300&width=300&text=Team+Meeting",
    platform: "Facebook",
    date: "2024-01-18",
    caption: "Strategy meeting with the team",
    likes: 156,
    comments: 18,
  },
  {
    id: "4",
    url: "/placeholder.svg?height=300&width=300&text=Public+Speech",
    platform: "Instagram",
    date: "2024-01-17",
    caption: "Speaking at the town hall meeting",
    likes: 312,
    comments: 45,
  },
  {
    id: "5",
    url: "/placeholder.svg?height=300&width=300&text=Volunteer+Work",
    platform: "Twitter",
    date: "2024-01-16",
    caption: "Volunteering at the local food bank",
    likes: 278,
    comments: 38,
  },
  {
    id: "6",
    url: "/placeholder.svg?height=300&width=300&text=Family+Photo",
    platform: "Facebook",
    date: "2024-01-15",
    caption: "Family time is important",
    likes: 423,
    comments: 67,
  },
]

export function PhotoTab({ profile }: PhotoTabProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filterPlatform, setFilterPlatform] = useState("all")
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  const filteredPhotos = mockPhotos.filter((photo) => filterPlatform === "all" || photo.platform === filterPlatform)

  const platforms = ["Instagram", "Twitter", "Facebook"]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Photo Gallery</h3>
        <div className="flex items-center space-x-3">
          <Select value={filterPlatform} onValueChange={setFilterPlatform}>
            <SelectTrigger className="w-40 bg-slate-700 border-slate-600 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="all">All Platforms</SelectItem>
              {platforms.map((platform) => (
                <SelectItem key={platform} value={platform}>
                  {platform}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center bg-slate-700 rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              className={`p-2 ${viewMode === "grid" ? "bg-slate-600" : ""}`}
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              className={`p-2 ${viewMode === "list" ? "bg-slate-600" : ""}`}
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>

          <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="flex items-center space-x-4 text-sm text-slate-400">
        <span>{filteredPhotos.length} photos</span>
        <Badge variant="secondary" className="bg-slate-700 text-slate-300">
          {platforms.length} platforms
        </Badge>
      </div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((photo) => (
            <Dialog key={photo.id}>
              <DialogTrigger asChild>
                <Card className="bg-slate-800 border-slate-700 cursor-pointer hover:ring-1 hover:ring-blue-500 transition-all">
                  <CardContent className="p-0">
                    <div className="relative">
                      <img
                        src={photo.url || "/placeholder.svg"}
                        alt={photo.caption}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 right-2">
                        <Badge variant="secondary" className="bg-black/50 text-white text-xs">
                          {photo.platform}
                        </Badge>
                      </div>
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="bg-black/50 rounded px-2 py-1">
                          <p className="text-white text-xs truncate">{photo.caption}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {photo.date}
                        </div>
                        <div className="flex items-center space-x-2">
                          <span>❤️ {photo.likes}</span>
                          <span>💬 {photo.comments}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-slate-800 border-slate-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <img
                      src={photo.url || "/placeholder.svg"}
                      alt={photo.caption}
                      className="w-full h-auto rounded-lg"
                    />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Badge variant="secondary" className="bg-slate-700 text-slate-300 mb-2">
                        {photo.platform}
                      </Badge>
                      <h3 className="text-lg font-semibold text-white">{photo.caption}</h3>
                    </div>

                    <div className="flex items-center text-slate-400">
                      <Calendar className="h-4 w-4 mr-2" />
                      {photo.date}
                    </div>

                    <div className="flex items-center space-x-4 text-slate-400">
                      <span>❤️ {photo.likes} likes</span>
                      <span>💬 {photo.comments} comments</span>
                    </div>

                    <div className="pt-4">
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        <Eye className="h-4 w-4 mr-2" />
                        View Original Post
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPhotos.map((photo) => (
            <Card key={photo.id} className="bg-slate-800 border-slate-700">
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={photo.url || "/placeholder.svg"}
                    alt={photo.caption}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                        {photo.platform}
                      </Badge>
                      <span className="text-slate-400 text-sm">{photo.date}</span>
                    </div>
                    <p className="text-white font-medium mb-1">{photo.caption}</p>
                    <div className="flex items-center space-x-4 text-sm text-slate-400">
                      <span>❤️ {photo.likes}</span>
                      <span>💬 {photo.comments}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
