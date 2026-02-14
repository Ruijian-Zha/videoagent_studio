"use client"

import { useState, useMemo } from "react"
import type { Project, Scene } from "@/lib/types"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { Link2, Search, ChevronLeft, ChevronRight } from "lucide-react"

const SCENES_PER_PAGE = 10

interface SceneSidebarProps {
  project: Project
  scenes: Scene[]
  selectedSceneId: string
  onSelectScene: (id: string) => void
}

function getStatusColor(status: string) {
  switch (status) {
    case "done":
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
    case "in_progress":
      return "bg-amber-500/20 text-amber-400 border-amber-500/30"
    case "rendering":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    case "queued":
      return "bg-neutral-500/20 text-neutral-400 border-neutral-500/30"
    default:
      return "bg-neutral-500/20 text-neutral-400 border-neutral-500/30"
  }
}

function formatStatus(status: string) {
  return status.replace(/_/g, " ")
}

export function SceneSidebar({
  project,
  scenes,
  selectedSceneId,
  onSelectScene,
}: SceneSidebarProps) {
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(0)

  const filtered = useMemo(() => {
    if (!search.trim()) return scenes
    const q = search.toLowerCase()
    return scenes.filter(
      (s) =>
        s.id.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.act.toLowerCase().includes(q) ||
        s.status.toLowerCase().includes(q)
    )
  }, [scenes, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / SCENES_PER_PAGE))
  const currentPage = Math.min(page, totalPages - 1)
  const paged = filtered.slice(
    currentPage * SCENES_PER_PAGE,
    (currentPage + 1) * SCENES_PER_PAGE
  )

  const scenesByAct: Record<string, Scene[]> = {}
  for (const scene of paged) {
    if (!scenesByAct[scene.act]) scenesByAct[scene.act] = []
    scenesByAct[scene.act].push(scene)
  }

  const hasDependency = (scene: Scene) =>
    scene.shots.some((shot) => shot.depends_on.mode !== "none")

  return (
    <aside className="flex w-80 shrink-0 flex-col border-r border-neutral-800 bg-neutral-950">
      {/* Header */}
      <div className="border-b border-neutral-800 px-5 py-3">
        <p className="text-xs font-semibold tracking-wide text-neutral-300">
          {project.title}
        </p>
        <p className="mt-0.5 text-[11px] text-neutral-600">
          {scenes.length} scene{scenes.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Search */}
      <div className="border-b border-neutral-800 px-4 py-3">
        <div className="flex items-center gap-2 rounded-md border border-neutral-800 bg-neutral-900 px-3 py-1.5">
          <Search className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
          <input
            type="text"
            placeholder="Search scenes..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(0)
            }}
            className="w-full bg-transparent text-xs text-neutral-200 placeholder:text-neutral-600 outline-none"
          />
        </div>
      </div>

      {/* Scene list */}
      <ScrollArea className="flex-1">
        <div className="p-3">
          {paged.length === 0 ? (
            <p className="px-2 py-8 text-center text-xs text-neutral-600">
              No scenes match your search.
            </p>
          ) : (
            project.acts.map((act, actIndex) => {
              const actScenes = scenesByAct[act.id]
              if (!actScenes || actScenes.length === 0) return null
              return (
                <div key={act.id}>
                  {actIndex > 0 && Object.keys(scenesByAct).indexOf(act.id) > 0 && (
                    <Separator className="my-3 bg-neutral-800" />
                  )}
                  <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                    {act.label}
                  </p>
                  <div className="flex flex-col gap-1">
                    {actScenes.map((scene) => {
                      const totalOutputs = scene.shots.reduce(
                        (acc, shot) => acc + shot.outputs.length,
                        0
                      )
                      return (
                        <button
                          key={scene.id}
                          onClick={() => onSelectScene(scene.id)}
                          className={cn(
                            "flex items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors",
                            selectedSceneId === scene.id
                              ? "bg-neutral-800/80 text-neutral-100"
                              : "text-neutral-400 hover:bg-neutral-800/40 hover:text-neutral-200"
                          )}
                        >
                          <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded bg-neutral-800">
                            <img
                              src={scene.cover_thumbnail}
                              alt={`${scene.id} thumbnail`}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-medium text-neutral-500">
                                {scene.id}
                              </span>
                              <span className="text-[10px] text-neutral-600">
                                {scene.shots.length} shot{scene.shots.length !== 1 ? "s" : ""}
                                {totalOutputs > 0 && ` \u00b7 ${totalOutputs} out`}
                              </span>
                              {hasDependency(scene) && (
                                <Link2 className="h-3 w-3 text-neutral-600" />
                              )}
                            </div>
                            <p className="truncate text-sm leading-tight">
                              {scene.title}
                            </p>
                            <Badge
                              variant="outline"
                              className={cn(
                                "mt-1 h-4 px-1.5 text-[9px] font-medium uppercase tracking-wide",
                                getStatusColor(scene.status)
                              )}
                            >
                              {formatStatus(scene.status)}
                            </Badge>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </ScrollArea>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-neutral-800 px-4 py-2.5">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            className="flex h-7 w-7 items-center justify-center rounded text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-neutral-200 disabled:opacity-30 disabled:hover:bg-transparent"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-[11px] font-medium text-neutral-500">
            {currentPage + 1} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={currentPage >= totalPages - 1}
            className="flex h-7 w-7 items-center justify-center rounded text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-neutral-200 disabled:opacity-30 disabled:hover:bg-transparent"
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </aside>
  )
}
