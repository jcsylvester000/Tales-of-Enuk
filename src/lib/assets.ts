import generated from "@/content/assets.generated.json";
import canonField from "@/content/canon-field.generated.json";
import issue02 from "@/content/issue02.generated.json";
import canonMoves from "@/content/canon-moves.generated.json";

/**
 * Typed access to the art imported by scripts/import-assets.ts.
 * The JSON is generated: run `npm run assets` after changing scripts/asset-manifest.json.
 */
export interface Asset {
  id: string;
  src: string;
  width: number;
  height: number;
  title?: string;
  download?: string;
  frames?: number;
  frameW?: number;
  frameH?: number;
  cols?: number;
  rows?: number;
  fps?: number;
}

/**
 * Batch 15: canon battle moves composited by scripts/canon-moves.py (Malakor, DEC-156), as `malakor-canon-<move>`
 * (idle, regular-attack, vagris-slash). Each carries its own fps.
 */
const canonTable: Record<string, Asset> = Object.fromEntries(
  Object.entries(canonMoves as Record<string, Omit<Asset, "id"> & { fps: number }>).map(([move, m]) => {
    const id = `malakor-canon-${move.replace(/_/g, "-")}`;
    return [id, { ...m, id }];
  }),
);

/** Batch 18: canon field sheets cut by scripts/lyra-sheets.py, as `<hero>-cn-<anim>` like Malakor's. */
const fieldTable: Record<string, Asset> = Object.fromEntries(
  Object.entries(canonField as Record<string, Omit<Asset, "id">>).map(([name, m]) => {
    const id = name.replace("-canon-", "-cn-");
    return [id, { ...m, id }];
  }),
);

/** Batch 20: the Christmas cover, the anime hero poses and the Frostfell captures (scripts/issue02-assets.py). */
const table = {
  ...(generated as Record<string, Asset>),
  ...(issue02 as Record<string, Asset>),
  ...canonTable,
  ...fieldTable,
};

export function asset(id: string): Asset {
  const a = table[id];
  if (!a)
    throw new Error(`Unknown asset "${id}". Is it in scripts/asset-manifest.json, and was \`npm run assets\` run?`);
  return a;
}

export function hasAsset(id: string): boolean {
  return id in table;
}

export const allAssets = (): Asset[] => Object.values(table);
