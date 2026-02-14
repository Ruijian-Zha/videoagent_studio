import type { Project, Scene, Asset, AssetUsage } from "./types"

const project: Project = {
  title: "CORTES",
  acts: [
    { id: "PROLOGUE", label: "PROLOGUE" },
    { id: "ACT_1_CUBA", label: "ACT I \u2014 CUBA" },
  ],
  scene_order: ["S01", "S02", "S03", "S04", "S05"],
}

const scenes: Record<string, Scene> = {
  S01: {
    id: "S01",
    act: "PROLOGUE",
    title: "Runner Through the Jungle",
    status: "done",
    cover_thumbnail: "/media/thumbs/S01.jpg",
    script_raw:
      "EXT. MESOAMERICAN JUNGLE \u2014 NIGHT\n\nA young RUNNER sprints barefoot through dense tropical undergrowth. Moonlight slashes through the canopy. He clutches a knotted reed bundle \u2014 a message.\n\nHis breathing is ragged. Sweat slicks his painted skin. Behind him, the faint glow of torches \u2014 pursuers.\n\nHe vaults a fallen log, lands hard, keeps running.\n\nRUNNER (V.O.)\n(Nahuatl, subtitled)\nThe feathered serpent stirs in the East.\nThe pale ones ride the water.\n\nHe bursts through the tree line onto a cliff edge. Below: a vast lake city glittering with ten thousand fires.\n\nTENOCHTITLAN.\n\nHe pauses, chest heaving, then descends.",
    shots: [
      {
        id: "S01-01",
        title: "Jungle sprint \u2014 tracking wide",
        prompt: {
          active: "v2",
          versions: {
            v1: {
              text: "A young Aztec runner sprints through a dense jungle at night. Moonlight cuts through the canopy. He clutches @image1. His skin is painted with ritual markings. Behind him, faint torchlight from pursuers.",
              created_at: "2026-02-10T10:00:00Z",
            },
            v2: {
              text: "Cinematic wide shot. A young Aztec runner @image1 sprints barefoot through dense tropical jungle at night. Dramatic moonlight slashes through canopy. He clutches a knotted @image2. Sweat glistens on painted skin. Faint orange torchlight glows behind him. Camera tracks alongside. Film grain, anamorphic lens.",
              created_at: "2026-02-12T14:30:00Z",
            },
          },
        },
        asset_bindings: [
          { token: "@image1", asset_id: "runner" },
          { token: "@image2", asset_id: "bundle" },
        ],
        depends_on: { mode: "none" },
        outputs: [
          {
            id: "S01-01_out_v1",
            thumbnail: "/media/thumbs/S01_out_v1.jpg",
            video: "/media/videos/S01_out_v1.mp4",
            status: "done",
            duration_sec: 12,
            seed: "48291",
            created_at: "2026-02-10T12:00:00Z",
            notes: "First pass \u2014 good motion, needs color grading",
          },
          {
            id: "S01-01_out_v2",
            thumbnail: "/media/thumbs/S01_out_v2.jpg",
            video: "/media/videos/S01_out_v2.mp4",
            status: "done",
            duration_sec: 12,
            seed: "48291",
            created_at: "2026-02-12T16:00:00Z",
            notes: "Revised color grading, improved moonlight. Approved.",
          },
        ],
      },
      {
        id: "S01-02",
        title: "Cliff reveal \u2014 Tenochtitlan",
        prompt: {
          active: "v1",
          versions: {
            v1: {
              text: "The runner bursts through the tree line onto a cliff edge. Camera pushes past him to reveal a vast lake city below glittering with ten thousand fires. TENOCHTITLAN. @image1 pauses, chest heaving. Epic scale, anamorphic.",
              created_at: "2026-02-12T15:00:00Z",
            },
          },
        },
        asset_bindings: [{ token: "@image1", asset_id: "runner" }],
        depends_on: { mode: "previous_shot" },
        outputs: [],
      },
    ],
  },
  S02: {
    id: "S02",
    act: "PROLOGUE",
    title: "Moctezuma Receives the Message",
    status: "done",
    cover_thumbnail: "/media/thumbs/S02.jpg",
    script_raw:
      "INT. MOCTEZUMA\u2019S THRONE ROOM \u2014 NIGHT\n\nVast and dim. Copal smoke drifts between obsidian columns. MOCTEZUMA II sits on a jaguar-skin throne, adorned in turquoise and gold.\n\nThe Runner enters, prostrate. A PRIEST takes the bundle, unties it, reads the knotted cords.\n\nPRIEST\n(translating)\nStrange vessels on the Eastern sea.\nMen with skin like maize dough.\nThey carry thunder.\n\nMoctezuma\u2019s face is unreadable. He raises a hand.\n\nMOCTEZUMA\nBring me the codex of Quetzalcoatl.\n\nA servant scurries away. Moctezuma stares into the smoke.",
    shots: [
      {
        id: "S02-01",
        title: "Throne room \u2014 wide establishing",
        prompt: {
          active: "v1",
          versions: {
            v1: {
              text: "Interior of a grand Aztec throne room at night. @image1 sits on a jaguar-skin throne, adorned in turquoise and gold. Copal smoke drifts between obsidian columns. A @image2 kneels prostrate before him, presenting a knotted @image3. Dim firelight. Cinematic, dramatic lighting.",
              created_at: "2026-02-11T09:00:00Z",
            },
          },
        },
        asset_bindings: [
          { token: "@image1", asset_id: "moctezuma" },
          { token: "@image2", asset_id: "runner" },
          { token: "@image3", asset_id: "bundle" },
        ],
        depends_on: { mode: "specific_shot", shot_id: "S01-01" },
        outputs: [
          {
            id: "S02-01_out_v1",
            thumbnail: "/media/thumbs/S02_out_v1.jpg",
            video: "/media/videos/S02_out_v1.mp4",
            status: "done",
            duration_sec: 15,
            seed: "73104",
            created_at: "2026-02-11T12:00:00Z",
            notes: "Strong throne room atmosphere. Smoke dynamics good.",
          },
        ],
      },
      {
        id: "S02-02",
        title: "Close-up \u2014 Moctezuma\u2019s reaction",
        prompt: {
          active: "v1",
          versions: {
            v1: {
              text: "Extreme close-up of @image1 face. His expression is unreadable as he processes the news. Firelight flickers across turquoise jewelry. He raises a hand slowly. Copal smoke curls. Cinematic, shallow depth of field.",
              created_at: "2026-02-11T10:00:00Z",
            },
          },
        },
        asset_bindings: [{ token: "@image1", asset_id: "moctezuma" }],
        depends_on: { mode: "previous_shot" },
        outputs: [],
      },
    ],
  },
  S03: {
    id: "S03",
    act: "PROLOGUE",
    title: "Sleeping Quarters \u2014 Rooftop Comet",
    status: "in_progress",
    cover_thumbnail: "/media/thumbs/S03.jpg",
    script_raw:
      "CUT TO: INT. MOCTEZUMA\u2019S SLEEPING QUARTERS \u2014 LATER\n\nMoctezuma lies awake on a reed mat, staring at the ceiling. His wife LADY TECUTLI sleeps beside him.\n\nHe rises, wraps himself in a cloak, and climbs stone stairs to the rooftop.\n\nEXT. TEMPLE ROOFTOP \u2014 CONTINUOUS\n\nThe city spreads below, silver under moonlight. Canals reflect the stars.\n\nMoctezuma looks up. A COMET streaks across the sky \u2014 brilliant, terrible.\n\nMOCTEZUMA\n(whispered)\nCe Acatl...\n\nHis hands tremble.",
    shots: [
      {
        id: "S03-01",
        title: "Sleeping quarters \u2014 restless",
        prompt: {
          active: "v1",
          versions: {
            v1: {
              text: "@image1 lies awake on a reed mat in dark sleeping quarters. His wife sleeps beside him. He rises, wraps himself in a cloak. Interior, dim moonlight through stone windows. Cinematic, anamorphic.",
              created_at: "2026-02-14T00:00:00Z",
            },
          },
        },
        asset_bindings: [{ token: "@image1", asset_id: "moctezuma" }],
        depends_on: { mode: "specific_video", shot_id: "S02-01", video_id: "S02-01_out_v1" },
        outputs: [
          {
            id: "S03-01_out_v1",
            thumbnail: "/media/thumbs/S03_out_v1.jpg",
            video: "/media/videos/S03_out_v1.mp4",
            status: "rendering",
            duration_sec: 18,
            seed: "90221",
            created_at: "2026-02-14T01:00:00Z",
            notes: "Rooftop comet sequence. Currently rendering.",
          },
        ],
      },
      {
        id: "S03-02",
        title: "Rooftop \u2014 comet reveal",
        prompt: {
          active: "v1",
          versions: {
            v1: {
              text: "@image1 stands on a temple rooftop. The city of Tenochtitlan spreads below, silver under moonlight. Canals reflect stars. He looks up \u2014 a brilliant comet streaks across the sky. @image2 coiled on stone railing. @image3 sits on a ledge. Cinematic, epic, anamorphic.",
              created_at: "2026-02-14T00:30:00Z",
            },
          },
        },
        asset_bindings: [
          { token: "@image1", asset_id: "moctezuma" },
          { token: "@image2", asset_id: "python" },
          { token: "@image3", asset_id: "bundle" },
        ],
        depends_on: { mode: "previous_shot" },
        outputs: [],
      },
      {
        id: "S03-03",
        title: "Close-up \u2014 trembling hands",
        prompt: {
          active: "v1",
          versions: {
            v1: {
              text: "Extreme close-up of @image1 trembling hands against the night sky. The comet reflects in his eyes. He whispers. Cinematic macro, shallow depth of field, anamorphic bokeh.",
              created_at: "2026-02-14T01:00:00Z",
            },
          },
        },
        asset_bindings: [{ token: "@image1", asset_id: "moctezuma" }],
        depends_on: { mode: "previous_shot" },
        outputs: [],
      },
    ],
  },
  S04: {
    id: "S04",
    act: "ACT_1_CUBA",
    title: "Cortes in Santiago de Cuba",
    status: "queued",
    cover_thumbnail: "/media/thumbs/S04.jpg",
    script_raw:
      "EXT. PORT OF SANTIAGO DE CUBA \u2014 DAY\n\nHeat haze over a colonial harbor. Spanish galleons bob at anchor. Dockworkers haul cargo.\n\nHERNAN CORTES (33), lean and sharp-eyed, watches from a balcony above the port. He wears modest clothes \u2014 not yet the conqueror.\n\nA MESSENGER arrives, breathless.\n\nMESSENGER\nDon Hern\u00e1n \u2014 Governor Vel\u00e1zquez\nhas signed the commission.\nYou sail for Yucat\u00e1n.\n\nCortes smiles \u2014 not warmth, but calculation.\n\nCORTES\nPrepare the ships. All of them.",
    shots: [
      {
        id: "S04-01",
        title: "Harbor establishing \u2014 wide",
        prompt: {
          active: "v1",
          versions: {
            v1: {
              text: "Exterior, colonial Caribbean port. @image1 \u2014 a lean Spanish man \u2014 watches from a balcony. Heat haze, galleons at anchor, dockworkers below. Bright tropical daylight. 16th century setting. Cinematic wide shot, period costumes.",
              created_at: "2026-02-13T11:00:00Z",
            },
          },
        },
        asset_bindings: [{ token: "@image1", asset_id: "papa" }],
        depends_on: { mode: "none" },
        outputs: [],
      },
      {
        id: "S04-02",
        title: "Balcony \u2014 messenger arrives",
        prompt: {
          active: "v1",
          versions: {
            v1: {
              text: "Medium shot on balcony. @image1 turns as a breathless messenger arrives. The messenger delivers news. Cortes smiles \u2014 calculating, not warm. Tropical light, period costumes. Cinematic.",
              created_at: "2026-02-13T11:30:00Z",
            },
          },
        },
        asset_bindings: [{ token: "@image1", asset_id: "papa" }],
        depends_on: { mode: "previous_shot" },
        outputs: [],
      },
    ],
  },
  S05: {
    id: "S05",
    act: "ACT_1_CUBA",
    title: "Fleet Assembly at Trinidad",
    status: "queued",
    cover_thumbnail: "/media/thumbs/S05.jpg",
    script_raw:
      "EXT. HARBOR OF TRINIDAD, CUBA \u2014 DAWN\n\nEleven ships at anchor. Soldiers, horses, dogs, and supplies are loaded aboard.\n\nCortes moves among the men, inspecting weapons, checking provisions.\n\nCORTES\nEvery man carries his own weight.\nNo exceptions.\n\nA grizzled CAPTAIN approaches.\n\nCAPTAIN\nVel\u00e1zquez\u2019s men are asking questions.\nThey say he may revoke the charter.\n\nCORTES\n(without pausing)\nThen we sail tonight.\n\nThe Captain nods and moves off. Cortes looks out at the horizon \u2014 west, toward the unknown.",
    shots: [
      {
        id: "S05-01",
        title: "Fleet at dawn \u2014 establishing",
        prompt: {
          active: "v1",
          versions: {
            v1: {
              text: "Dawn harbor scene. Eleven 16th-century Spanish ships at anchor. @image1 inspects soldiers and supplies on the dock. Horses, dogs, crates. Golden dawn light. Wide cinematic shot, epic scale. Period-accurate costumes and vessels.",
              created_at: "2026-02-13T15:00:00Z",
            },
          },
        },
        asset_bindings: [{ token: "@image1", asset_id: "papa" }],
        depends_on: { mode: "specific_shot", shot_id: "S04-01" },
        outputs: [],
      },
    ],
  },
}

const assets: Asset[] = [
  {
    id: "runner",
    type: "character",
    name: "Runner",
    thumb: "/media/assets/runner.jpg",
    description: "Young Aztec messenger runner. Athletic build, painted skin with ritual markings. Carries messages encoded as knotted reed bundles between cities. Fast, desperate, loyal.",
    created_at: "2026-02-09T08:00:00Z",
  },
  {
    id: "papa",
    type: "character",
    name: "Papa / Cortes",
    thumb: "/media/assets/papa.jpg",
    description: "Hernan Cortes at 33. Lean, sharp-eyed, calculating. Not yet the conqueror \u2014 still a colonial opportunist in modest clothing. Short dark beard, intense gaze. Charismatic and dangerous.",
    created_at: "2026-02-09T08:30:00Z",
  },
  {
    id: "moctezuma",
    type: "character",
    name: "Moctezuma",
    thumb: "/media/assets/moctezuma.jpg",
    description: "Emperor Moctezuma II. Regal, composed, restrained. Adorned in turquoise and gold jewelry with feathered headdress. Noble bearing, haunted by omens. The weight of an empire in his eyes.",
    created_at: "2026-02-09T09:00:00Z",
  },
  {
    id: "bundle",
    type: "prop",
    name: "Reed Bundle",
    thumb: "/media/assets/bundle.jpg",
    description: "Knotted reed bundle used as an Aztec message system. Dried reeds tied with cord knots encoding information. Carried by runners across the empire. Small enough to clutch while sprinting.",
    created_at: "2026-02-09T10:00:00Z",
  },
  {
    id: "python",
    type: "prop",
    name: "Python",
    thumb: "/media/assets/python.jpg",
    description: "Large python snake. Coiled, detailed scales. Used as a symbolic presence in temple and palace scenes. Represents the feathered serpent motif.",
    created_at: "2026-02-10T06:00:00Z",
  },
]

export function getProject(): Project {
  return project
}

export function getScene(sceneId: string): Scene {
  return scenes[sceneId]
}

export function getAllScenes(sceneOrder: string[]): Scene[] {
  return sceneOrder.map((id) => scenes[id])
}

export function getAssets(): Asset[] {
  return assets
}

export function getAssetById(id: string): Asset | undefined {
  return assets.find((a) => a.id === id)
}

export function computeAllAssetUsage(): AssetUsage[] {
  const allScenes = getAllScenes(project.scene_order)
  return assets.map((asset) => {
    const sceneSet = new Set<string>()
    const shotList: AssetUsage["shots"] = []

    for (const scene of allScenes) {
      for (const shot of scene.shots) {
        const used = shot.asset_bindings.some((b) => b.asset_id === asset.id)
        if (used) {
          sceneSet.add(scene.id)
          shotList.push({
            scene_id: scene.id,
            scene_title: scene.title,
            shot_id: shot.id,
            shot_title: shot.title,
          })
        }
      }
    }

    const sceneList = Array.from(sceneSet).map((sid) => {
      const s = allScenes.find((sc) => sc.id === sid)!
      return { id: s.id, title: s.title, act: s.act }
    })

    return {
      asset,
      usage_count: shotList.length,
      scenes: sceneList,
      shots: shotList,
    }
  })
}

export function computeAssetUsage(assetId: string): AssetUsage | undefined {
  const asset = getAssetById(assetId)
  if (!asset) return undefined
  return computeAllAssetUsage().find((u) => u.asset.id === assetId)
}
