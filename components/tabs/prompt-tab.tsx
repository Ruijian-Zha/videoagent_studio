import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Shot } from "@/lib/types"

interface PromptTabProps {
  prompt: Shot["prompt"]
}

export function PromptTab({ prompt }: PromptTabProps) {
  const versionKeys = Object.keys(prompt.versions).sort()

  return (
    <div className="max-w-2xl space-y-6">
      {versionKeys.map((vKey, i) => {
        const version = prompt.versions[vKey]
        const isActive = vKey === prompt.active
        const date = new Date(version.created_at)

        return (
          <div key={vKey}>
            {i > 0 && <Separator className="mb-6 bg-neutral-800" />}
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-sm font-medium text-neutral-400">
                {vKey}
              </span>
              {isActive && (
                <Badge
                  variant="outline"
                  className="h-4 border-emerald-500/30 bg-emerald-500/20 px-1.5 text-[9px] font-semibold uppercase tracking-wide text-emerald-400"
                >
                  active
                </Badge>
              )}
              <span className="text-xs text-neutral-600">
                {date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
              <p className="text-sm leading-relaxed text-neutral-300 whitespace-pre-wrap">
                {highlightTokens(version.text)}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function highlightTokens(text: string) {
  const parts = text.split(/(@image\d+)/g)
  return parts.map((part, i) => {
    if (/^@image\d+$/.test(part)) {
      return (
        <span
          key={i}
          className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-xs font-medium text-amber-400"
        >
          {part}
        </span>
      )
    }
    return part
  })
}
