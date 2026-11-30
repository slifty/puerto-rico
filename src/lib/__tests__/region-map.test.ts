import { describe, expect, it } from "vitest";
import {
	EXTRA_CLICK_AREAS,
	MAPPED_REGIONS,
	REGION_MAP_VIEW_BOX,
	REGION_PATHS,
	regionViewBox,
} from "../region-map.ts";

const pointsIn = (path: string) =>
	[...path.matchAll(/(?<x>[\d.]+) (?<y>[\d.]+)/gv)].map(({ groups }) => ({
		x: Number(groups?.x),
		y: Number(groups?.y),
	}));

const boundsOf = (path: string) => {
	const xs = pointsIn(path).map(({ x }) => x);
	const ys = pointsIn(path).map(({ y }) => y);
	return {
		left: Math.min(...xs),
		right: Math.max(...xs),
		top: Math.min(...ys),
		bottom: Math.max(...ys),
	};
};

const [, , mapWidth = 0, mapHeight = 0] =
	REGION_MAP_VIEW_BOX.split(" ").map(Number);

describe("REGION_PATHS", () => {
	it("draws every mapped region", () => {
		expect(Object.keys(REGION_PATHS).toSorted()).toEqual(
			MAPPED_REGIONS.toSorted(),
		);
	});

	it.each(MAPPED_REGIONS)("keeps %s inside the map", (region) => {
		const { left, right, top, bottom } = boundsOf(REGION_PATHS[region]);
		expect(left).toBeGreaterThanOrEqual(0);
		expect(top).toBeGreaterThanOrEqual(0);
		expect(right).toBeLessThanOrEqual(mapWidth);
		expect(bottom).toBeLessThanOrEqual(mapHeight);
	});
});

describe("regionViewBox", () => {
	it.each(MAPPED_REGIONS)("fits tightly around %s", (region) => {
		const { left, right, top, bottom } = boundsOf(REGION_PATHS[region]);
		const [x = 0, y = 0, width = 0, height = 0] = regionViewBox(region)
			.split(" ")
			.map(Number);
		expect(x).toBe(left);
		expect(y).toBe(top);
		expect(x + width).toBeCloseTo(right);
		expect(y + height).toBeCloseTo(bottom);
	});
});

describe("EXTRA_CLICK_AREAS", () => {
	it.each(Object.entries(EXTRA_CLICK_AREAS))(
		"keeps the area for %s off other regions",
		(owner, area) => {
			const { left, right, top, bottom } = boundsOf(area);
			const covered = MAPPED_REGIONS.filter(
				(region) =>
					region !== owner &&
					pointsIn(REGION_PATHS[region]).some(
						({ x, y }) => x >= left && x <= right && y >= top && y <= bottom,
					),
			);
			expect(covered).toEqual([]);
		},
	);
});
