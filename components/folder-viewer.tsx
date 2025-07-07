"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { ContentPanel } from "./content-panel"
import { Header } from "./header"

export interface Profile {
  id: string
  name: string
  platform: string
  username: string
  avatar?: string
}

export interface Subcase {
  id: string
  name: string
  profiles: Profile[]
  createdAt: string
}

export interface CaseFolder {
  id: string
  name: string
  description?: string
  subcases: Subcase[]
  createdAt: string
  status: "active" | "completed" | "paused"
}

export interface SelectedItem {
  type: "case" | "subcase" | "profile"
  caseId?: string
  subcaseId?: string
  profileId?: string
}

export function FolderViewer() {
  const [cases, setCases] = useState<CaseFolder[]>([
    {
      id: "1",
      name: "Political Campaign 2024",
      description: "Monitoring political discourse and sentiment",
      status: "active",
      createdAt: "2024-01-15",
      subcases: [
        {
          id: "1-1",
          name: "Twitter Analysis",
          createdAt: "2024-01-16",
          profiles: [
            { id: "1-1-1", name: "John Politician", platform: "Twitter", username: "@johnpol" },
            { id: "1-1-2", name: "Campaign Official", platform: "Twitter", username: "@campaign2024" },
          ],
        },
        {
          id: "1-2",
          name: "Instagram Monitoring",
          createdAt: "2024-01-17",
          profiles: [{ id: "1-2-1", name: "Political Influencer", platform: "Instagram", username: "@polinfluencer" }],
        },
      ],
    },
    {
      id: "2",
      name: "Brand Reputation Analysis",
      description: "Tracking brand mentions and sentiment",
      status: "completed",
      createdAt: "2024-01-10",
      subcases: [
        {
          id: "2-1",
          name: "Social Media Mentions",
          createdAt: "2024-01-11",
          profiles: [{ id: "2-1-1", name: "Brand Account", platform: "Facebook", username: "@brandofficial" }],
        },
      ],
    },
  ])

  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null)
  const [activeTab, setActiveTab] = useState<string>("content")
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedItems(newExpanded)
  }

  const addCase = (name: string, description?: string) => {
    const newCase: CaseFolder = {
      id: Date.now().toString(),
      name,
      description,
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
      subcases: [],
    }
    setCases([...cases, newCase])
  }

  const addSubcase = (caseId: string, name: string) => {
    setCases(
      cases.map((c) =>
        c.id === caseId
          ? {
              ...c,
              subcases: [
                ...c.subcases,
                {
                  id: `${caseId}-${Date.now()}`,
                  name,
                  createdAt: new Date().toISOString().split("T")[0],
                  profiles: [],
                },
              ],
            }
          : c,
      ),
    )
  }

  const addProfile = (caseId: string, subcaseId: string, profile: Omit<Profile, "id">) => {
    setCases(
      cases.map((c) =>
        c.id === caseId
          ? {
              ...c,
              subcases: c.subcases.map((s) =>
                s.id === subcaseId
                  ? {
                      ...s,
                      profiles: [...s.profiles, { ...profile, id: `${subcaseId}-${Date.now()}` }],
                    }
                  : s,
              ),
            }
          : c,
      ),
    )
  }

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar
        cases={cases}
        selectedItem={selectedItem}
        expandedItems={expandedItems}
        onSelectItem={setSelectedItem}
        onToggleExpanded={toggleExpanded}
        onAddCase={addCase}
        onAddSubcase={addSubcase}
        onAddProfile={addProfile}
      />
      <div className="flex-1 flex flex-col">
        <Header />
        <ContentPanel cases={cases} selectedItem={selectedItem} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  )
}
