"use client"

import { useState } from "react"
import type { Asset } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

interface AssetsTabProps {
  bindings: Array<{
    token: string
    asset_id: string
    asset: Asset
  }>
}

export function AssetsTab({ bindings }: AssetsTabProps) {
  const [previewAsset, setPreviewAsset] = useState<Asset | null>(null)

  if (bindings.length === 0) {
    return (
      <p className="text-sm text-neutral-500">No assets bound to this scene.</p>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {bindings.map(({ token, asset }) => (
          <button
            key={token}
            onClick={() => setPreviewAsset(asset)}
            className="group overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50 text-left transition-colors hover:border-neutral-700"
          >
            <div className="aspect-square overflow-hidden bg-neutral-800">
              <img
                src={asset.thumb}
                alt={asset.name}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2">
                <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-400">
                  {token}
                </span>
                <Badge
                  variant="outline"
                  className="h-4 border-neutral-700 px-1.5 text-[9px] font-medium uppercase tracking-wide text-neutral-500"
                >
                  {asset.type}
                </Badge>
              </div>
              <p className="mt-1.5 text-sm font-medium text-neutral-300">
                {asset.name}
              </p>
            </div>
          </button>
        ))}
      </div>

      <Dialog open={!!previewAsset} onOpenChange={() => setPreviewAsset(null)}>
        <DialogContent className="max-w-lg border-neutral-800 bg-neutral-900 p-0 overflow-hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>{previewAsset?.name}</DialogTitle>
            <DialogDescription>Asset preview for {previewAsset?.name}</DialogDescription>
          </DialogHeader>
          {previewAsset && (
            <>
              <div className="aspect-square bg-neutral-800">
                <img
                  src={previewAsset.thumb}
                  alt={previewAsset.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-6 pb-5 pt-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-neutral-100">
                    {previewAsset.name}
                  </h3>
                  <Badge
                    variant="outline"
                    className="h-5 border-neutral-700 px-2 text-[10px] font-medium uppercase tracking-wide text-neutral-400"
                  >
                    {previewAsset.type}
                  </Badge>
                </div>
                <p className="mt-1 font-mono text-xs text-neutral-500">
                  {previewAsset.id}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
