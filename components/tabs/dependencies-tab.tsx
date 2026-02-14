import type { Shot } from "@/lib/types"
import { ArrowRight, Unlink, Link2 } from "lucide-react"

interface DependenciesTabProps {
  shot: Shot
}

function describeDependency(dep: Shot["depends_on"]): {
  label: string
  detail: string
} {
  switch (dep.mode) {
    case "none":
      return {
        label: "No dependencies",
        detail: "This shot is independent and can be rendered in any order.",
      }
    case "previous_shot":
      return {
        label: "Previous shot",
        detail:
          "This shot depends on the previous shot in the sequence. It must be rendered after its predecessor completes.",
      }
    case "specific_shot":
      return {
        label: "Specific shot",
        detail: `Depends on shot ${dep.shot_id ?? "unknown"}.`,
      }
    case "specific_video":
      return {
        label: "Specific video output",
        detail: `Depends on video ${dep.video_id ?? "unknown"} from shot ${dep.shot_id ?? "unknown"}.`,
      }
    default:
      return { label: "Unknown", detail: "" }
  }
}

export function DependenciesTab({ shot }: DependenciesTabProps) {
  const dep = shot.depends_on
  const info = describeDependency(dep)

  return (
    <div className="max-w-2xl">
      <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
        <div className="flex items-start gap-3">
          {dep.mode === "none" ? (
            <Unlink className="mt-0.5 h-5 w-5 shrink-0 text-neutral-600" />
          ) : (
            <Link2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400/60" />
          )}
          <div>
            <p className="text-sm font-medium text-neutral-300">{info.label}</p>
            <p className="mt-1 text-xs text-neutral-500">{info.detail}</p>
          </div>
        </div>
      </div>

      {dep.mode !== "none" && (
        <div className="mt-6 flex items-center gap-4">
          <div className="rounded-md border border-neutral-700 bg-neutral-800 px-4 py-3">
            <p className="font-mono text-xs font-medium text-neutral-400">
              {shot.id}
            </p>
            <p className="text-sm text-neutral-200">{shot.title}</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-neutral-600" />
          <div className="rounded-md border border-amber-500/20 bg-amber-500/5 px-4 py-3">
            <p className="font-mono text-xs font-medium text-amber-400">
              {dep.mode === "previous_shot"
                ? "Previous shot"
                : dep.mode === "specific_video"
                ? `${dep.shot_id} / ${dep.video_id}`
                : dep.shot_id}
            </p>
            <p className="text-xs text-neutral-500 capitalize">{dep.mode.replace(/_/g, " ")}</p>
          </div>
        </div>
      )}
    </div>
  )
}
