import { getProject, getAllScenes, getAssets } from "@/lib/data"
import { Dashboard } from "@/components/dashboard"

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ scene?: string; shot?: string }>
}) {
  const { scene, shot } = await searchParams
  const project = getProject()
  const scenes = getAllScenes(project.scene_order)
  const assets = getAssets()

  return (
    <Dashboard
      project={project}
      scenes={scenes}
      assets={assets}
      initialSceneId={scene}
      initialShotId={shot}
    />
  )
}
