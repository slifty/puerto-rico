export interface Point {
	readonly x: number;
	readonly y: number;
}

const HALF_TURNS = 2;
const QUARTER = 0.25;
const HALF = 0.5;
const DECIMAL_PLACES = 2;
const FULL_TURN = HALF_TURNS * Math.PI;
const TOP = -QUARTER * FULL_TURN;

export const pointOnCircle = (radius: number, turns: number): Point => {
	const angle = TOP + turns * FULL_TURN;
	return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
};

export const sliceCenter = (
	index: number,
	count: number,
	radius: number,
): Point => pointOnCircle(radius, (index + HALF) / count);

const formatPoint = ({ x, y }: Point): string =>
	`${x.toFixed(DECIMAL_PLACES)} ${y.toFixed(DECIMAL_PLACES)}`;

export const slicePath = (
	index: number,
	count: number,
	innerRadius: number,
	outerRadius: number,
): string => {
	const start = index / count;
	const end = (index + 1) / count;
	const largeArc = end - start > HALF ? "1" : "0";
	const outer = `${String(outerRadius)} ${String(outerRadius)}`;
	const inner = `${String(innerRadius)} ${String(innerRadius)}`;
	return [
		`M ${formatPoint(pointOnCircle(outerRadius, start))}`,
		`A ${outer} 0 ${largeArc} 1 ${formatPoint(pointOnCircle(outerRadius, end))}`,
		`L ${formatPoint(pointOnCircle(innerRadius, end))}`,
		`A ${inner} 0 ${largeArc} 0 ${formatPoint(pointOnCircle(innerRadius, start))}`,
		"Z",
	].join(" ");
};
