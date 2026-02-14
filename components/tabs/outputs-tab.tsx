"use client"

import { useState } from "react"
import type { ShotOutput } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { Clock, Hash, Play, Calendar } from "lucide-react"

interface OutputsTabProps {
  outputs: ShotOutput[]
}

function getOutputStatusColor(status: string) {
  switch (status) {
    case "done":
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
    case "rendering":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    case "failed":
      return "bg-red-500/20 text-red-400 border-red-500/30"
    default:
      return "bg-neutral-500/20 text-neutral-400 border-neutral-500/30"
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function OutputsTab({ outputs }: OutputsTabProps) {
  const [previewOutput, setPreviewOutput] = useState<ShotOutput | null>(null)

  if (outputs.length === 0) {
    return (
      <p className="text-sm text-neutral-500">No outputs for this shot yet.</p>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {outputs.map((output) => (
          <button
            key={output.id}
            onClick={() => setPreviewOutput(output)}
            className="group overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50 text-left transition-colors hover:border-neutral-700"
          >
            <div className="relative aspect-video overflow-hidden bg-neutral-800">
              <img
                src={output.thumbnail}
                alt={`${output.id} thumbnail`}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Play className="h-4 w-4 text-white" />
                </div>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "absolute right-2 top-2 h-5 px-2 text-[10px] font-semibold uppercase tracking-wide",
                  getOutputStatusColor(output.status)
                )}
              >
                {output.status}
              </Badge>
            </div>
            <div className="p-3">
              <p className="font-mono text-xs font-medium text-neutral-400">
                {output.id}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {output.duration_sec}s
                </span>
                <span className="flex items-center gap-1">
                  <Hash className="h-3 w-3" />
                  {output.seed}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(output.created_at)}
                </span>
              </div>
              {output.notes && (
                <p className="mt-2 text-xs text-neutral-500 line-clamp-2">
                  {output.notes}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      <Dialog open={!!previewOutput} onOpenChange={() => setPreviewOutput(null)}>
        <DialogContent className="max-w-3xl border-neutral-800 bg-neutral-900 p-0 overflow-hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>{previewOutput?.id}</DialogTitle>
            <DialogDescription>Video output preview for {previewOutput?.id}</DialogDescription>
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
                  Your browser does not support the video element.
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
                      getOutputStatusColor(previewOutput.status)
                    )}
                  >
                    {previewOutput.status}
                  </Badge>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-6 text-xs text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    Duration: {previewOutput.duration_sec}s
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
    </>
  )
}
