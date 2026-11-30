import type { Region } from "./schemas/region.ts";

export interface RegionColors {
	readonly background: string;
	readonly tag: string;
}

export const REGION_COLORS: Readonly<Record<Region, RegionColors>> = {
	metro: { background: "#fbd3e0", tag: "#b0285f" },
	north: { background: "#cbdffa", tag: "#1f5cae" },
	south: { background: "#ffd9b5", tag: "#a84800" },
	east: { background: "#cdebc5", tag: "#2a7330" },
	west: { background: "#fbeb9b", tag: "#776000" },
	"central-mountains": { background: "#dfd0f7", tag: "#6b3fb3" },
	"vieques-and-culebra": { background: "#b3e9e6", tag: "#0a6b6b" },
	anywhere: { background: "#e5e3df", tag: "#57534e" },
};
