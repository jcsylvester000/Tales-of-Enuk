import generated from "@/content/assets.generated.json";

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
}

const table = generated as Record<string, Asset>;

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
