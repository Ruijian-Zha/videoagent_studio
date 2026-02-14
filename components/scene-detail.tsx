"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import type { Scene, Asset, Shot, ShotOutput } from "@/lib/types"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import {
  ChevronDown,
  ChevronRight,
  Link2,
  Unlink,
  Play,
  Clock,
  Hash,
  Calendar,
  Film,
} from "lucide-react"

/* ─── Helpers ─── */

function getStatusColor(status: string) {
  switch (status) {
    case "done":
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
    case "in_progress":
      return "bg-amber-500/20 text-amber-400 border-amber-500/30"
    case "rendering":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    case "queued":
    default:
      return "bg-neutral-500/20 text-neutral-400 border-neutral-500/30"
  }
}

function formatStatus(status: string) {
  return status.replace(/_/g, " ")
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function highlightTokens(text: string) {
  const parts = text.split(/(@image\d+)/g)
  return parts.map((part, i) => {
    if (/^@image\d+$/.test(part)) {
      return (
        <span
          key={i}
          className="rounded bg-amber-500/15 px-1 py-0.5 font-mono text-[11px] font-medium text-amber-400"
        >
          {part}
        </span>
      )
    }
    return part
  })
}

const tabTriggerClass =
  "rounded-none border-b-2 border-transparent px-4 text-xs font-medium uppercase tracking-wider text-neutral-500 data-[state=active]:border-neutral-100 data-[state=active]:bg-transparent data-[state=active]:text-neutral-100 data-[state=active]:shadow-none"

/* ─── Props ─── */

interface SceneDetailProps {
  scene: Scene
  assets: Asset[]
  initialShotId?: string
}

/* ─── Main component ─── */

export function SceneDetail({ scene, assets, initialShotId }: SceneDetailProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [expandedShotId, setExpandedShotId] = useState<string | null>(
    initialShotId && scene.shots.some((s) => s.id === initialShotId)
      ? initialShotId
      : null
  )
  const [previewOutput, setPreviewOutput] = useState<ShotOutput | null>(null)

  useEffect(() => {
    setActiveTab("overview")
    setExpandedShotId(null)
  }, [scene.id])

  const totalOutputs = scene.shots.reduce((acc, s) => acc + s.outputs.length, 0)

  const sceneAssetIds = useMemo(() => {
    const ids = new Set<string>()
    for (const shot of scene.shots) {
      for (const b of shot.asset_bindings) ids.add(b.asset_id)
    }
    return ids
  }, [scene.shots])

  const sceneAssets = useMemo(
    () => assets.filter((a) => sceneAssetIds.has(a.id)),
    [assets, sceneAssetIds]
  )

  // Find "final" video = last done output from last shot
  const finalVideo = useMemo(() => {
    for (let i = scene.shots.length - 1; i >= 0; i--) {
      const doneOutputs = scene.shots[i].outputs.filter((o) => o.status === "done")
      if (doneOutputs.length > 0) return doneOutputs[doneOutputs.length - 1]
    }
    return null
  }, [scene.shots])

  const scriptLines = scene.script_raw.split("\n")
  const previewLines = scriptLines.slice(0, 12)
  const hasMoreScript = scriptLines.length > 12

  return (
    <div className="flex h-full flex-col">
      {/* Scene header */}
      <header className="shrink-0 border-b border-neutral-800 bg-neutral-950 px-8 py-5">
        <div className="flex items-start gap-4">
          <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-md bg-neutral-800">
            <img
              src={scene.cover_thumbnail}
              alt={`${scene.id} cover`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-semibold text-neutral-500">
                {scene.id}
              </span>
              <Badge
                variant="outline"
                className={cn(
                  "h-5 px-2 text-[10px] font-semibold uppercase tracking-wide",
                  getStatusColor(scene.status)
                )}
              >
                {formatStatus(scene.status)}
              </Badge>
            </div>
            <h2 className="mt-1 text-xl font-semibold text-neutral-100 text-balance">
              {scene.title}
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              {scene.shots.length} shot{scene.shots.length !== 1 ? "s" : ""}
              {" \u00b7 "}
              {totalOutputs} output{totalOutputs !== 1 ? "s" : ""}
              {" \u00b7 "}
              {sceneAssets.length} asset{sceneAssets.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="flex min-h-0 flex-1 flex-col"
      >
        <div className="shrink-0 border-b border-neutral-800 bg-neutral-950 px-8">
          <TabsList className="h-10 bg-transparent p-0">
            <TabsTrigger value="overview" className={tabTriggerClass}>
              Overview
            </TabsTrigger>
            <TabsTrigger value="script" className={tabTriggerClass}>
              Script
            </TabsTrigger>
            <TabsTrigger value="scene-assets" className={tabTriggerClass}>
              Scene Assets
            </TabsTrigger>
            <TabsTrigger value="final-video" className={tabTriggerClass}>
              Final Video
            </TabsTrigger>
          </TabsList>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-8">
            {/* ─── Overview tab ─── */}
            <TabsContent value="overview" className="mt-0 space-y-10">
              {/* A) Script preview */}
              <section>
                <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                  Script
                </h3>
                <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
                  <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-neutral-300">
                    {previewLines.map((line, i) => {
                      const trimmed = line.trim()
                      if (/^(EXT\.|INT\.|CUT TO:)/.test(trimmed)) {
                        return (
                          <span key={i} className="block font-bold text-neutral-100">
                            {line}{"\n"}
                          </span>
                        )
                      }
                      if (
                        /^[A-Z][A-Z\s'()]+$/.test(trimmed) &&
                        trimmed.length > 1 &&
                        !trimmed.startsWith("EXT") &&
                        !trimmed.startsWith("INT")
                      ) {
                        return (
                          <span key={i} className="block font-semibold text-amber-400/80">
                            {line}{"\n"}
                          </span>
                        )
                      }
                      if (/^\(.*\)$/.test(trimmed)) {
                        return (
                          <span key={i} className="block italic text-neutral-500">
                            {line}{"\n"}
                          </span>
                        )
                      }
                      if (trimmed === "") return <span key={i} className="block">{"\n"}</span>
                      return <span key={i} className="block">{line}{"\n"}</span>
                    })}
                  </pre>
                  {hasMoreScript && (
                    <button
                      onClick={() => setActiveTab("script")}
                      className="mt-3 text-xs font-medium text-neutral-400 transition-colors hover:text-neutral-200"
                    >
                      View full script
                    </button>
                  )}
                </div>
              </section>

              {/* B) Shot list */}
              <section>
                <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                  Shot List
                </h3>
                <div className="flex flex-col gap-2">
                  {scene.shots.map((shot) => (
                    <ShotRow
                      key={shot.id}
                      shot={shot}
                      assets={assets}
                      expanded={expandedShotId === shot.id}
                      onToggle={() =>
                        setExpandedShotId(expandedShotId === shot.id ? null : shot.id)
                      }
                      onPreviewOutput={setPreviewOutput}
                    />
                  ))}
                </div>
              </section>

              {/* C) Scene-level assets */}
              <section>
                <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                  Scene Assets
                </h3>
                {sceneAssets.length === 0 ? (
                  <p className="text-xs text-neutral-600">No assets used in this scene.</p>
                ) : (
                  <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 lg:grid-cols-6">
                    {sceneAssets.map((asset) => (
                      <Link
                        key={asset.id}
                        href={`/assets/${asset.id}`}
                        className="group overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50 transition-colors hover:border-neutral-700"
                      >
                        <div className="aspect-square overflow-hidden bg-neutral-800">
                          <img
                            src={asset.thumb}
                            alt={asset.name}
                            className="h-full w-full object-cover transition-transform group-hover:scale-105"
                          />
                        </div>
                        <div className="px-2 py-1.5">
                          <p className="truncate text-[11px] font-medium text-neutral-300">
                            {asset.name}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              {/* D) Scene final video */}
              <section>
                <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                  Final Video
                </h3>
                {finalVideo ? (
                  <button
                    onClick={() => setPreviewOutput(finalVideo)}
                    className="group w-full max-w-xl overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50 text-left transition-colors hover:border-neutral-700"
                  >
                    <div className="relative aspect-video overflow-hidden bg-neutral-800">
                      <img
                        src={finalVideo.thumbnail}
                        alt="Final video thumbnail"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                          <Play className="h-5 w-5 text-white" />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 px-4 py-3">
                      <span className="font-mono text-xs text-neutral-400">
                        {finalVideo.id}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-neutral-500">
                        <Clock className="h-3 w-3" />
                        {finalVideo.duration_sec}s
                      </span>
                      <Badge
                        variant="outline"
                        className="h-4 border-emerald-500/30 bg-emerald-500/20 px-1.5 text-[9px] font-medium uppercase text-emerald-400"
                      >
                        {finalVideo.status}
                      </Badge>
                    </div>
                  </button>
                ) : (
                  <div className="flex items-center justify-center rounded-lg border border-dashed border-neutral-800 bg-neutral-900/30 py-12">
                    <div className="text-center">
                      <Film className="mx-auto h-8 w-8 text-neutral-700" />
                      <p className="mt-2 text-xs text-neutral-600">
                        No final video available yet
                      </p>
                    </div>
                  </div>
                )}
              </section>
            </TabsContent>

            {/* ─── Script tab ─── */}
            <TabsContent value="script" className="mt-0">
              <ScriptFull script={scene.script_raw} notes={scene.notes} />
            </TabsContent>

            {/* ─── Scene Assets tab ─── */}
            <TabsContent value="scene-assets" className="mt-0">
              <SceneAssetsTab
                scene={scene}
                assets={sceneAssets}
              />
            </TabsContent>

            {/* ─── Final Video tab ─── */}
            <TabsContent value="final-video" className="mt-0">
              <FinalVideoTab
                scene={scene}
                finalVideo={finalVideo}
                onPreview={setPreviewOutput}
              />
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>

      {/* Video preview dialog */}
      <Dialog open={!!previewOutput} onOpenChange={() => setPreviewOutput(null)}>
        <DialogContent className="max-w-3xl border-neutral-800 bg-neutral-900 p-0 overflow-hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>{previewOutput?.id}</DialogTitle>
            <DialogDescription>Video output preview</DialogDescription>
          </DialogHeader>
          {previewOutput && (
            <>
              <div className="aspect-video bg-black">
                <video
                  src={previewOutput.video}
                  controls
                  autoPlay
                  className="h-full w-full"
                  poster={previewOutput.thumbnail}
                >
                  <track kind="captions" />
                </video>
              </div>
              <div className="px-6 pb-5 pt-3">
                <div className="flex items-center gap-3">
                  <h3 className="font-mono text-sm font-semibold text-neutral-100">
                    {previewOutput.id}
                  </h3>
                  <Badge
                    variant="outline"
                    className={cn(
                      "h-5 px-2 text-[10px] font-semibold uppercase tracking-wide",
                      getStatusColor(previewOutput.status)
                    )}
                  >
                    {previewOutput.status}
                  </Badge>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-6 text-xs text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {previewOutput.duration_sec}s
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Hash className="h-3.5 w-3.5" />
                    Seed: {previewOutput.seed}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(previewOutput.created_at)}
                  </span>
                </div>
                {previewOutput.notes && (
                  <p className="mt-3 text-sm text-neutral-400">
                    {previewOutput.notes}
                  </p>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

/* ─── Shot row (expandable) ─── */

function ShotRow({
  shot,
  assets,
  expanded,
  onToggle,
  onPreviewOutput,
}: {
  shot: Shot
  assets: Asset[]
  expanded: boolean
  onToggle: () => void
  onPreviewOutput: (o: ShotOutput) => void
}) {
  const promptText =
    shot.prompt.versions[shot.prompt.active]?.text ?? ""
  const firstSentence = promptText.split(/\.\s/)[0] + (promptText.includes(".") ? "." : "")
  const boundAssets = shot.asset_bindings
    .map((b) => assets.find((a) => a.id === b.asset_id))
    .filter(Boolean) as Asset[]
  const hasDep = shot.depends_on.mode !== "none"

  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900/40 overflow-hidden">
      {/* Collapsed row */}
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-neutral-800/40"
      >
        {expanded ? (
          <ChevronDown className="h-4 w-4 shrink-0 text-neutral-600" />
        ) : (
          <ChevronRight className="h-4 w-4 shrink-0 text-neutral-600" />
        )}

        {/* Thumbnail */}
        {shot.outputs.length > 0 ? (
          <div className="h-10 w-16 shrink-0 overflow-hidden rounded bg-neutral-800">
            <img
              src={shot.outputs[0].thumbnail}
              alt={`${shot.id} thumb`}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex h-10 w-16 shrink-0 items-center justify-center rounded bg-neutral-800">
            <Film className="h-4 w-4 text-neutral-700" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-medium text-neutral-500">
              {shot.id}
            </span>
            <span className="truncate text-sm text-neutral-300">{shot.title}</span>
          </div>
          <p className="mt-0.5 truncate text-xs text-neutral-600">{firstSentence}</p>
        </div>

        {/* Meta indicators */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Asset circles */}
          <div className="flex -space-x-1.5">
            {boundAssets.slice(0, 3).map((a) => (
              <div
                key={a.id}
                className="h-5 w-5 overflow-hidden rounded-full border border-neutral-700 bg-neutral-800"
              >
                <img src={a.thumb} alt={a.name} className="h-full w-full object-cover" />
              </div>
            ))}
            {boundAssets.length > 3 && (
              <div className="flex h-5 w-5 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800 text-[8px] text-neutral-500">
                +{boundAssets.length - 3}
              </div>
            )}
          </div>

          {hasDep && <Link2 className="h-3.5 w-3.5 text-neutral-600" />}

          {shot.outputs.length > 0 && (
            <Badge
              variant="outline"
              className="h-4 border-neutral-700 px-1.5 text-[9px] text-neutral-500"
            >
              {shot.outputs.length} out
            </Badge>
          )}
        </div>
      </button>

      {/* Expanded detail */}
      {expanded && (
        <div className="border-t border-neutral-800 px-5 py-5 space-y-5">
          {/* Prompt (full) */}
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
              Prompt ({shot.prompt.active})
            </p>
            <div className="rounded-md border border-neutral-800 bg-neutral-900/60 p-4">
              <p className="text-sm leading-relaxed text-neutral-300 whitespace-pre-wrap">
                {highlightTokens(promptText)}
              </p>
            </div>
          </div>

          {/* Assets */}
          {boundAssets.length > 0 && (
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                Assets
              </p>
              <div className="flex flex-wrap gap-3">
                {shot.asset_bindings.map((b) => {
                  const asset = assets.find((a) => a.id === b.asset_id)
                  if (!asset) return null
                  return (
                    <Link
                      key={b.token}
                      href={`/assets/${asset.id}`}
                      className="group flex items-center gap-2.5 rounded-md border border-neutral-800 bg-neutral-900/50 px-3 py-2 transition-colors hover:border-neutral-700"
                    >
                      <div className="h-8 w-8 overflow-hidden rounded bg-neutral-800">
                        <img
                          src={asset.thumb}
                          alt={asset.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="rounded bg-amber-500/15 px-1 py-0.5 font-mono text-[10px] font-medium text-amber-400">
                          {b.token}
                        </span>
                        <p className="mt-0.5 text-xs text-neutral-300 group-hover:text-neutral-100">
                          {asset.name}
                        </p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

          {/* Dependency */}
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
              Dependency
            </p>
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              {shot.depends_on.mode === "none" ? (
                <>
                  <Unlink className="h-3.5 w-3.5 text-neutral-600" />
                  <span>Independent</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5 text-amber-400/60" />
                  <span className="capitalize">
                    {shot.depends_on.mode.replace(/_/g, " ")}
                    {shot.depends_on.shot_id && (
                      <span className="ml-1 font-mono text-neutral-500">
                        {shot.depends_on.shot_id}
                      </span>
                    )}
                    {shot.depends_on.video_id && (
                      <span className="ml-1 font-mono text-neutral-500">
                        / {shot.depends_on.video_id}
                      </span>
                    )}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Outputs */}
          {shot.outputs.length > 0 && (
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                Outputs
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {shot.outputs.map((output) => (
                  <button
                    key={output.id}
                    onClick={() => onPreviewOutput(output)}
                    className="group overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50 text-left transition-colors hover:border-neutral-700"
                  >
                    <div className="relative aspect-video overflow-hidden bg-neutral-800">
                      <img
                        src={output.thumbnail}
                        alt={output.id}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                          <Play className="h-3.5 w-3.5 text-white" />
                        </div>
                      </div>
                    </div>
                    <div className="px-2.5 py-2">
                      <p className="font-mono text-[10px] text-neutral-500">
                        {output.id}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-[10px] text-neutral-600">
                        <span>{output.duration_sec}s</span>
                        <Badge
                          variant="outline"
                          className={cn(
                            "h-3.5 px-1 text-[8px] font-medium uppercase",
                            getStatusColor(output.status)
                          )}
                        >
                          {output.status}
                        </Badge>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* ─── Script (full) ─── */

function ScriptFull({ script, notes }: { script: string; notes?: string }) {
  const lines = script.split("\n")
  return (
    <div className="max-w-2xl space-y-6">
      <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-6">
        <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-neutral-300">
          {lines.map((line, i) => {
            const trimmed = line.trim()
            if (/^(EXT\.|INT\.|CUT TO:)/.test(trimmed)) {
              return <span key={i} className="block font-bold text-neutral-100">{line}{"\n"}</span>
            }
            if (
              /^[A-Z][A-Z\s'()]+$/.test(trimmed) &&
              trimmed.length > 1 &&
              !trimmed.startsWith("EXT") &&
              !trimmed.startsWith("INT")
            ) {
              return <span key={i} className="block font-semibold text-amber-400/80">{line}{"\n"}</span>
            }
            if (/^\(.*\)$/.test(trimmed)) {
              return <span key={i} className="block italic text-neutral-500">{line}{"\n"}</span>
            }
            if (trimmed === "") return <span key={i} className="block">{"\n"}</span>
            return <span key={i} className="block">{line}{"\n"}</span>
          })}
        </pre>
      </div>
      {notes && (
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
            Scene Notes
          </p>
          <p className="text-sm leading-relaxed text-neutral-400">{notes}</p>
        </div>
      )}
    </div>
  )
}

/* ─── Final Video tab ─── */

function FinalVideoTab({
  scene,
  finalVideo,
  onPreview,
}: {
  scene: Scene
  finalVideo: ShotOutput | null
  onPreview: (o: ShotOutput) => void
}) {
  if (!finalVideo) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-dashed border-neutral-800 bg-neutral-900/30 py-20">
        <div className="text-center">
          <Film className="mx-auto h-10 w-10 text-neutral-700" />
          <p className="mt-3 text-sm text-neutral-500">No final video available</p>
          <p className="mt-1 text-xs text-neutral-600">
            The final stitched video for {scene.id} has not been generated yet.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl space-y-4">
      <button
        onClick={() => onPreview(finalVideo)}
        className="group w-full overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50 text-left transition-colors hover:border-neutral-700"
      >
        <div className="relative aspect-video overflow-hidden bg-black">
          <img
            src={finalVideo.thumbnail}
            alt="Final video"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              <Play className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </button>

      <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
        <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-400">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-600">ID</p>
            <p className="mt-1 font-mono text-xs text-neutral-300">{finalVideo.id}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-600">Duration</p>
            <p className="mt-1 text-xs text-neutral-300">{finalVideo.duration_sec}s</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-600">Seed</p>
            <p className="mt-1 font-mono text-xs text-neutral-300">{finalVideo.seed}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-600">Created</p>
            <p className="mt-1 text-xs text-neutral-300">{formatDate(finalVideo.created_at)}</p>
          </div>
        </div>
        {finalVideo.notes && (
          <>
            <Separator className="my-4 bg-neutral-800" />
            <p className="text-sm text-neutral-400">{finalVideo.notes}</p>
          </>
        )}
      </div>
    </div>
  )
}

/* ─── Scene Assets tab ─── */

function SceneAssetsTab({
  scene,
  assets,
}: {
  scene: Scene
  assets: Asset[]
}) {
  // Count usage per asset within this scene
  const usageCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const shot of scene.shots) {
      for (const b of shot.asset_bindings) {
        counts[b.asset_id] = (counts[b.asset_id] ?? 0) + 1
      }
    }
    return counts
  }, [scene.shots])

  const sorted = [...assets].sort(
    (a, b) => (usageCounts[b.id] ?? 0) - (usageCounts[a.id] ?? 0)
  )

  if (sorted.length === 0) {
    return <p className="text-sm text-neutral-500">No assets used in this scene.</p>
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {sorted.map((asset) => (
        <Link
          key={asset.id}
          href={`/assets/${asset.id}`}
          className="group overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50 transition-colors hover:border-neutral-700"
        >
          <div className="aspect-square overflow-hidden bg-neutral-800">
            <img
              src={asset.thumb}
              alt={asset.name}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
            />
          </div>
          <div className="p-3">
            <p className="text-sm font-medium text-neutral-300">{asset.name}</p>
            <div className="mt-1.5 flex items-center gap-2">
              <Badge
                variant="outline"
                className="h-4 border-neutral-700 px-1.5 text-[9px] font-medium capitalize text-neutral-500"
              >
                {asset.type}
              </Badge>
              <span className="text-[10px] text-neutral-600">
                {usageCounts[asset.id] ?? 0} shot{(usageCounts[asset.id] ?? 0) !== 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
