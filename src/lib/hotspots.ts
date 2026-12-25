/**
 * Zones cliquables de la machine (une par compartiment).
 * Unité de la scène 3D : 1 unité = 10 cm (machine : 10 × 4 × 6, soit 100 × 40 × 60 cm).
 * Axes : x = longueur, y = hauteur (0 = sol), z = largeur (+z = façade).
 * `position` correspond au modèle Blender (/public/models/mdm.glb) ; `stylizedPosition`
 * à la machine stylisée affichée si ce fichier est absent.
 * Les textes (titre, technologie, fiche) se trouvent dans `Machine.hotspots.<id>` (src/messages).
 */
export const HOTSPOTS = [
  { id: "screen", position: [-3.1, 5.5, -2.0], stylizedPosition: [-3.1, 5.1, -0.2] },
  { id: "spinchip", position: [-0.4, 4.1, -1.2], stylizedPosition: [-0.2, 4.55, 0] },
  { id: "nasal", position: [-0.4, 4.2, 1.2], stylizedPosition: [1.85, 4.75, 1.15] },
  { id: "saliva", position: [-3.1, 4.1, 1.2], stylizedPosition: [1.85, 4.45, -1.3] },
  { id: "solution", position: [2.8, 5.0, 0], stylizedPosition: [3.85, 4.75, 0] },
] as const;

/** Hauteur (en unités de scène) dont le plateau se soulève en vue éclatée : tous les hotspots sont dessus. */
export const EXPLODED_LIFT = 3;

export type HotspotId = (typeof HOTSPOTS)[number]["id"];
