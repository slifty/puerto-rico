const FREE_DOLLARS = 0;
const LEVEL_1_MAX_DOLLARS = 50;
const LEVEL_2_MAX_DOLLARS = 100;
const LEVEL_3_MAX_DOLLARS = 200;
const LEVEL_4_MAX_DOLLARS = 300;

const LEVEL_LIMITS_DOLLARS: readonly number[] = [
	FREE_DOLLARS,
	LEVEL_1_MAX_DOLLARS,
	LEVEL_2_MAX_DOLLARS,
	LEVEL_3_MAX_DOLLARS,
	LEVEL_4_MAX_DOLLARS,
];

export const FREE_LEVEL = 0;

export const { length: MAX_COST_LEVEL } = LEVEL_LIMITS_DOLLARS;

export const COST_LEVELS: readonly number[] = [
	FREE_LEVEL,
	...LEVEL_LIMITS_DOLLARS.map((_, index) => index + 1),
];

export const costLevel = (dollars: number): number =>
	LEVEL_LIMITS_DOLLARS.filter((limit) => dollars > limit).length;
