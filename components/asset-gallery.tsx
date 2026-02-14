"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import type { Project, AssetUsage } from "@/lib/types"
import { ProjectHeader } from "@/components/project-header"
import { Badge } from "@/components/ui/badge"
import { Search, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

type SortMode = "usage" | "alpha" | "type" | "recent"

const sortLabels: Record<SortMode, string> = {
  usage: "Usage count",
  alpha: "Alphabetical",
  type: "Type",
  recent: "Recently added",
}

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

interface AssetGalleryProps {
  project: Project
  assetUsages: AssetUsage[]
}

export function AssetGallery({ project, assetUsages }: AssetGalleryProps) {
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState<SortMode>("usage")
  const [sortOpen, setSortOpen] = useState(false)

  const filtered = useMemo(() => {
    let items = assetUsages
    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(
        (u) =>
          u.asset.name.toLowerCase().includes(q) ||
          u.asset.type.toLowerCase().includes(q) ||
          u.asset.id.toLowerCase().includes(q) ||
          u.scenes.some((s) => s.id.toLowerCase().includes(q))
      )
    }
    const sorted = [...items]
    switch (sort) {
      case "usage":
        sorted.sort((a, b) => b.usage_count - a.usage_count)
        break
      case "alpha":
        sorted.sort((a, b) => a.asset.name.localeCompare(b.asset.name))
        break
      case "type":
        sorted.sort((a, b) => a.asset.type.localeCompare(b.asset.type))
        break
      case "recent":
        sorted.sort((a, b) => {
          const da = a.asset.created_at ?? ""
          const db = b.asset.created_at ?? ""
          return db.localeCompare(da)
        })
        break
    }
    return sorted
  }, [assetUsages, search, sort])

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { character: 0, prop: 0, environment: 0 }
    for (const u of assetUsages) {
      counts[u.asset.type] = (counts[u.asset.type] ?? 0) + 1
    }
    return counts
  }, [assetUsages])

  return (
    <div className="flex h-screen flex-col bg-neutral-950 text-neutral-100">
      <ProjectHeader title={project.title} />

      <div className="flex-1 overflow-auto">
        <div className="mx-auto max-w-6xl px-6 py-8">
          {/* Page header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-100">
              Assets
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              {assetUsages.length} total
              {" \u00b7 "}
              {typeCounts.character} character{typeCounts.character !== 1 ? "s" : ""}
              {" \u00b7 "}
              {typeCounts.prop} prop{typeCounts.prop !== 1 ? "s" : ""}
              {" \u00b7 "}
              {typeCounts.environment} environment{typeCounts.environment !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Controls */}
          <div className="mb-6 flex items-center gap-4">
            <div className="flex flex-1 items-center gap-2 rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2">
              <Search className="h-4 w-4 shrink-0 text-neutral-500" />
              <input
                type="text"
                placeholder="Search by name, type, or scene ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-sm text-neutral-200 placeholder:text-neutral-600 outline-none"
              />
            </div>

            {/* Sort dropdown */}
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-2 rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-xs font-medium text-neutral-400 transition-colors hover:text-neutral-200"
              >
                Sort: {sortLabels[sort]}
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {sortOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setSortOpen(false)}
                  />
                  <div className="absolute right-0 z-20 mt-1 w-44 rounded-md border border-neutral-800 bg-neutral-900 py-1 shadow-xl">
                    {(Object.keys(sortLabels) as SortMode[]).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => {
                          setSort(mode)
                          setSortOpen(false)
                        }}
                        className={cn(
                          "w-full px-3 py-1.5 text-left text-xs transition-colors",
                          sort === mode
                            ? "bg-neutral-800 text-neutral-100"
                            : "text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-200"
                        )}
                      >
                        {sortLabels[mode]}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="flex items-center justify-center py-20 text-sm text-neutral-600">
              No assets match your search.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((usage) => (
                <Link
                  key={usage.asset.id}
                  href={`/assets/${usage.asset.id}`}
                  className="group overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50 transition-colors hover:border-neutral-700 hover:bg-neutral-900"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-800">
                    <img
                      src={usage.asset.thumb}
                      alt={usage.asset.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-medium text-neutral-200">
                      {usage.asset.name}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={cn(
                          "h-5 px-1.5 text-[10px] font-medium capitalize",
                          getTypeBadgeClass(usage.asset.type)
                        )}
                      >
                        {usage.asset.type}
                      </Badge>
                      <span className="text-[11px] text-neutral-500">
                        {usage.usage_count} shot{usage.usage_count !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
