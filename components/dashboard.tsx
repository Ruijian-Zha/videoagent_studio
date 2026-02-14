"use client"

import { useState } from "react"
import type { Project, Scene, Asset } from "@/lib/types"
import { ProjectHeader } from "@/components/project-header"
import { SceneSidebar } from "@/components/scene-sidebar"
import { SceneDetail } from "@/components/scene-detail"

interface DashboardProps {
  project: Project
  scenes: Scene[]
  assets: Asset[]
  initialSceneId?: string
  initialShotId?: string
}

export function Dashboard({ project, scenes, assets, initialSceneId, initialShotId }: DashboardProps) {
  const [selectedSceneId, setSelectedSceneId] = useState(
    (initialSceneId && scenes.some((s) => s.id === initialSceneId) ? initialSceneId : scenes[0]?.id) ?? ""
  )
  const selectedScene = scenes.find((s) => s.id === selectedSceneId)

  return (
    <div className="flex h-screen flex-col bg-neutral-950 text-neutral-100">
      <ProjectHeader title={project.title} />
      <div className="flex min-h-0 flex-1">
        <SceneSidebar
          project={project}
          scenes={scenes}
          selectedSceneId={selectedSceneId}
          onSelectScene={setSelectedSceneId}
        />
        <main className="flex-1 overflow-hidden">
          {selectedScene ? (
            <SceneDetail scene={selectedScene} assets={assets} initialShotId={initialShotId} />
          ) : (
            <div className="flex h-full items-center justify-center text-neutral-500">
              Select a scene
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
