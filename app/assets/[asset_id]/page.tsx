import { getProject, getAssets, computeAssetUsage } from "@/lib/data"
import { AssetDetail } from "@/components/asset-detail"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return getAssets().map((a) => ({ asset_id: a.id }))
}

export default async function AssetDetailPage({
  params,
}: {
  params: Promise<{ asset_id: string }>
}) {
  const { asset_id } = await params
  const project = getProject()
  const usage = computeAssetUsage(asset_id)

  if (!usage) notFound()

  return <AssetDetail project={project} usage={usage} />
}
