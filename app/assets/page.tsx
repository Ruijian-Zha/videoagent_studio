import { getProject, computeAllAssetUsage } from "@/lib/data"
import { AssetGallery } from "@/components/asset-gallery"

export default function AssetsPage() {
  const project = getProject()
  const assetUsages = computeAllAssetUsage()

  return <AssetGallery project={project} assetUsages={assetUsages} />
}
