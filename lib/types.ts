export interface Project {
  title: string
  acts: Act[]
  scene_order: string[]
}

export interface Act {
  id: string
  label: string
}

export interface PromptVersion {
  text: string
  created_at: string
}

export interface AssetBinding {
  token: string
  asset_id: string
}

export interface DependsOn {
  mode: "none" | "previous_shot" | "specific_shot" | "specific_video"
  shot_id?: string
  video_id?: string
}

export interface ShotOutput {
  id: string
  thumbnail: string
  video: string
  status: "done" | "rendering" | "failed" | "queued"
  duration_sec: number
  seed: string
  created_at: string
  notes?: string
}

export interface Shot {
  id: string
  title: string
  prompt: {
    active: string
    versions: Record<string, PromptVersion>
  }
  asset_bindings: AssetBinding[]
  depends_on: DependsOn
  outputs: ShotOutput[]
}

export interface Scene {
  id: string
  act: string
  title: string
  status: "done" | "in_progress" | "rendering" | "queued"
  script_raw: string
  cover_thumbnail: string
  notes?: string
  shots: Shot[]
}

export interface Asset {
  id: string
  type: "character" | "prop" | "environment"
  name: string
  thumb: string
  description?: string
  created_at?: string
}

export interface AssetUsage {
  asset: Asset
  usage_count: number
  scenes: { id: string; title: string; act: string }[]
  shots: { scene_id: string; scene_title: string; shot_id: string; shot_title: string }[]
}
