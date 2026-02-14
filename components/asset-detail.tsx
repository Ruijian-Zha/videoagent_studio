"use client"

import Link from "next/link"
import type { Project, AssetUsage } from "@/lib/types"
import { ProjectHeader } from "@/components/project-header"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Film, Crosshair } from "lucide-react"
import { cn } from "@/lib/utils"

function getTypeBadgeClass(type: string) {
  switch (type) {
    case "character":
      return "bg-sky-500/15 text-sky-400 border-sky-500/25"
    case "prop":
      return "bg-amber-500/15 text-amber-400 border-amber-500/25"
    case "environment":
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/25"
    default:
      return "bg-neutral-500/15 text-neutral-400 border-neutral-500/25"
  }
}

interface AssetDetailProps {
  project: Project
  usage: AssetUsage
}

export function AssetDetail({ project, usage }: AssetDetailProps) {
  const { asset, usage_count, scenes, shots } = usage

  return (
    <div className="flex h-screen flex-col bg-neutral-950 text-neutral-100">
      <ProjectHeader title={project.title} />

      <div className="flex-1 overflow-auto">
        <div className="mx-auto max-w-4xl px-6 py-8">
          {/* Back link */}
          <Link
            href="/assets"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All assets
          </Link>

          {/* Hero */}
          <div className="flex gap-6">
            <div className="h-48 w-48 shrink-0 overflow-hidden rounded-lg border border-neutral-800 bg-neutral-800">
              <img
                src={asset.thumb}
                alt={asset.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-2xl font-semibold text-neutral-100">
                {asset.name}
              </h1>
              <div className="mt-2 flex items-center gap-3">
                <Badge
                  variant="outline"
                  className={cn(
                    "h-5 px-2 text-[10px] font-semibold capitalize",
                    getTypeBadgeClass(asset.type)
                  )}
                >
                  {asset.type}
                </Badge>
                <span className="text-xs text-neutral-500">
                  Used in {usage_count} shot{usage_count !== 1 ? "s" : ""}
                  {" \u00b7 "}
                  {scenes.length} scene{scenes.length !== 1 ? "s" : ""}
                </span>
              </div>
              {asset.created_at && (
                <p className="mt-2 text-[11px] text-neutral-600">
                  Added{" "}
                  {new Date(asset.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          {asset.description && (
            <div className="mt-8">
              <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-neutral-500">
                Description
              </h2>
              <p className="text-sm leading-relaxed text-neutral-300">
                {asset.description}
              </p>
            </div>
          )}

          <Separator className="my-8 bg-neutral-800" />

          {/* Usage */}
          <div className="grid gap-8 md:grid-cols-2">
            {/* Scenes */}
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-500">
                <Film className="h-3.5 w-3.5" />
                Scenes ({scenes.length})
              </h2>
              {scenes.length === 0 ? (
                <p className="text-xs text-neutral-600">Not used in any scene.</p>
              ) : (
                <div className="flex flex-col gap-1">
                  {scenes.map((scene) => (
                    <div
                      key={scene.id}
                      className="flex items-center gap-3 rounded-md border border-neutral-800/50 bg-neutral-900/50 px-3 py-2.5"
                    >
                      <span className="font-mono text-xs font-medium text-neutral-500">
                        {scene.id}
                      </span>
                      <span className="text-sm text-neutral-300">
                        {scene.title}
                      </span>
                      <span className="ml-auto text-[10px] text-neutral-600">
                        {scene.act.replace(/_/g, " ")}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Shots */}
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-500">
                <Crosshair className="h-3.5 w-3.5" />
                Shots ({shots.length})
              </h2>
              {shots.length === 0 ? (
                <p className="text-xs text-neutral-600">Not used in any shot.</p>
              ) : (
                <div className="flex flex-col gap-1">
                  {shots.map((shot) => (
                    <Link
                      key={shot.shot_id}
                      href={`/dashboard?scene=${shot.scene_id}&shot=${shot.shot_id}`}
                      className="group flex items-center gap-3 rounded-md border border-neutral-800/50 bg-neutral-900/50 px-3 py-2.5 transition-colors hover:border-neutral-700 hover:bg-neutral-800/60"
                    >
                      <span className="font-mono text-xs font-medium text-neutral-500">
                        {shot.shot_id}
                      </span>
                      <span className="text-sm text-neutral-300 group-hover:text-neutral-100">
                        {shot.shot_title}
                      </span>
                      <span className="ml-auto text-[10px] text-neutral-600">
                        {shot.scene_id}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
