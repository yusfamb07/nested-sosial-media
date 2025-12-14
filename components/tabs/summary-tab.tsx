"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Brain, Target, Shield, AlertTriangle } from "lucide-react";
import type { Profile } from "@/components/folder-viewer"; // Assuming Profile type is exported from here or similar

interface SummaryTabProps {
  profile: any; // Using any for now to match the usage in page.tsx where profile type might vary
}

export function SummaryTab({ profile }: SummaryTabProps) {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">AI Summary</h2>
          <p className="text-muted-foreground">
            AI-generated insights and profile analysis
          </p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="h-3 w-3 text-blue-500" />
          AI Generated
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Profile Summary */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              Profile Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="leading-relaxed text-muted-foreground">
              Based on the analysis of recent activities, this profile
              demonstrates a strong inclination towards political discourse,
              specifically focusing on environmental policies and social justice
              issues. The user frequently engages with content related to
              climate change activism and often shares critical perspectives on
              government regulations.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Communication style is generally articulate but can become
              confrontational when discussing sensitive topics. There is a
              consistent pattern of high engagement during evening hours,
              suggesting this is when the user is most active online.
            </p>
          </CardContent>
        </Card>

        {/* Key Interests & Topics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-500" />
              Key Interests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {[
                "Environmental Policy",
                "Social Justice",
                "Climate Change",
                "Human Rights",
                "Grassroots Movements",
                "Renewable Energy",
              ].map((interest) => (
                <Badge
                  key={interest}
                  variant="outline"
                  className="bg-background"
                >
                  {interest}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Risk Assessment */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-500" />
              Risk Assessment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Influence Score</span>
              <span className="text-sm font-bold text-blue-500">
                High (8.5/10)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Radicalization Risk</span>
              <span className="text-sm font-bold text-green-500">Low</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Misinformation Spread</span>
              <span className="text-sm font-bold text-yellow-500">
                Moderate
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Potential Flags */}
        <Card className="md:col-span-2 border-yellow-500/20 bg-yellow-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-600 dark:text-yellow-500">
              <AlertTriangle className="h-5 w-5" />
              Potential Flags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>
                Frequent sharing of unverified news sources regarding local
                elections.
              </li>
              <li>
                Sudden spike in activity correlating with recent protest events.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
