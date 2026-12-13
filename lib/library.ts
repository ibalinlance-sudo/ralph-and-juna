// Lists the optimized photos in public/images/portrait and public/images/landscape
// so the dashboard can pick from them. Only .webp files are listed (run `pnpm images:webp <folder>`
// to make them from new .jpg/.png originals).
import fs from "fs";
import path from "path";

export type Library = { portrait: string[]; landscape: string[] };

const natural = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

function list(folder: "portrait" | "landscape"): string[] {
  const dir = path.join(process.cwd(), "public", "images", folder);
  try {
    return fs.readdirSync(dir)
      .filter((f) => f.toLowerCase().endsWith(".webp"))
      .sort(natural.compare)
      .map((f) => encodeURI(`/images/${folder}/${f}`)); // spaces would break <img srcset>
  } catch {
    return [];
  }
}

export function getLibrary(): Library {
  return { portrait: list("portrait"), landscape: list("landscape") };
}

const dec = (u: string) => { try { return decodeURI(u); } catch { return u; } };

/**
 * Saved content can point at photos that were deleted from public/images/portrait or /landscape (e.g. "couples (21)"
 * after the folder was replaced with fewer photos), which shows as a blank frame. Swap each missing one for an
 * existing photo from the same folder (same number wrapped around the folder, so the choice is stable), and drop
 * repeats this causes inside a list. A folder that can't be listed (e.g. not shipped with the server) is left as is.
 */
export function repairLibraryPaths<T>(content: T): T {
  const lib = getLibrary();
  const have: Record<string, Set<string>> = {
    portrait: new Set(lib.portrait.map(dec)), landscape: new Set(lib.landscape.map(dec)),
  };
  const fix = (u: string): string => {
    const m = /^\/images\/(portrait|landscape)\//.exec(u);
    if (!m) return u;
    const folder = m[1] as keyof Library, files = lib[folder];
    if (!files.length || have[folder].has(dec(u))) return u;
    const n = Number(/\((\d+)\)/.exec(dec(u))?.[1] ?? 1);
    return files[(Math.max(1, n) - 1) % files.length];
  };
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return fix(v);
    if (Array.isArray(v)) {
      const out = v.map(walk);
      return out.every((x) => typeof x === "string") ? out.filter((x, i) => out.indexOf(x) === i) : out;
    }
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(content) as T;
}
