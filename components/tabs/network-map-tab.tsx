"use client"

import { useState } from "react"
import { Network, Filter, Download, Maximize } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

interface SelectedProfile {
  id: string
  name: string
  platform: string
  username: string
  caseId: string
  subcaseId: string
}

interface NetworkMapTabProps {
  profile: SelectedProfile
}

const mockNetworkData = {
  nodes: [
    { id: "john", name: "John Politician", type: "main", connections: 15 },
    { id: "sarah", name: "Sarah Johnson", type: "influencer", connections: 8 },
    { id: "mike", name: "Mike Davis", type: "supporter", connections: 3 },
    { id: "campaign", name: "Campaign HQ", type: "organization", connections: 12 },
    { id: "news", name: "Local News", type: "media", connections: 6 },
  ],
  connections: [
    { from: "john", to: "sarah", strength: 0.9, type: "mentions" },
    { from: "john", to: "campaign", strength: 0.95, type: "affiliated" },
    { from: "sarah", to: "mike", strength: 0.6, type: "replies" },
    { from: "campaign", to: "news", strength: 0.7, type: "mentions" },
  ],
}

export function NetworkMapTab({ profile }: NetworkMapTabProps) {
  const [filterType, setFilterType] = useState("all")

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Network Visualization</h3>
        <div className="flex items-center space-x-3">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-40 bg-background border-input text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Connections</SelectItem>
              <SelectItem value="mentions">Mentions Only</SelectItem>
              <SelectItem value="replies">Replies Only</SelectItem>
              <SelectItem value="strong">Strong Connections</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm" className="border-border text-muted-foreground bg-transparent">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>

          <Button variant="outline" size="sm" className="border-border text-muted-foreground bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Network Visualization */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground">Interactive Network Map</CardTitle>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <Maximize className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-96 bg-muted rounded-lg border border-border flex items-center justify-center relative overflow-hidden">
                {/* Simulated Network Visualization */}
                <div className="absolute inset-0 p-8">
                  {/* Central Node */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center border-4 border-blue-400">
                      <span className="text-white text-xs font-bold">JP</span>
                    </div>
                    <p className="text-foreground text-xs text-center mt-1">John Politician</p>
                  </div>

                  {/* Connected Nodes */}
                  <div className="absolute top-1/4 left-1/4">
                    <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center border-2 border-purple-400">
                      <span className="text-white text-xs">SJ</span>
                    </div>
                    <p className="text-foreground text-xs text-center mt-1">Sarah J.</p>
                  </div>

                  <div className="absolute top-1/4 right-1/4">
                    <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center border-2 border-green-400">
                      <span className="text-white text-xs">MD</span>
                    </div>
                    <p className="text-foreground text-xs text-center mt-1">Mike D.</p>
                  </div>

                  <div className="absolute bottom-1/4 left-1/3">
                    <div className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center border-2 border-orange-400">
                      <span className="text-white text-xs">CH</span>
                    </div>
                    <p className="text-foreground text-xs text-center mt-1">Campaign</p>
                  </div>

                  <div className="absolute bottom-1/4 right-1/3">
                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center border-2 border-red-400">
                      <span className="text-white text-xs">LN</span>
                    </div>
                    <p className="text-foreground text-xs text-center mt-1">News</p>
                  </div>

                  {/* Connection Lines */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="#6366f1" strokeWidth="2" opacity="0.6" />
                    <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="#10b981" strokeWidth="1" opacity="0.4" />
                    <line x1="50%" y1="50%" x2="33%" y2="75%" stroke="#f59e0b" strokeWidth="3" opacity="0.8" />
                    <line x1="50%" y1="50%" x2="67%" y2="75%" stroke="#ef4444" strokeWidth="2" opacity="0.5" />
                    <line x1="25%" y1="25%" x2="75%" y2="25%" stroke="#8b5cf6" strokeWidth="1" opacity="0.3" />
                  </svg>
                </div>

                <div className="absolute bottom-4 left-4 text-muted-foreground text-xs">
                  <Network className="h-4 w-4 inline mr-1" />
                  Interactive mode - Click and drag to explore
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Network Statistics */}
        <div className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Network Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Nodes</span>
                <span className="text-foreground font-semibold">{mockNetworkData.nodes.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Connections</span>
                <span className="text-foreground font-semibold">{mockNetworkData.connections.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg. Connections</span>
                <span className="text-foreground font-semibold">6.8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network Density</span>
                <span className="text-foreground font-semibold">0.42</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Key Nodes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockNetworkData.nodes.map((node) => (
                <div key={node.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-foreground text-sm font-medium">{node.name}</p>
                    <Badge variant="outline" className="border-border text-muted-foreground text-xs">
                      {node.type}
                    </Badge>
                  </div>
                  <span className="text-muted-foreground text-sm">{node.connections}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
