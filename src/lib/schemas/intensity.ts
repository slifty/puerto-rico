import { z } from "zod";

const MIN_INTENSITY = 1;
export const MAX_INTENSITY = 4;

export const intensitySchema = z.int().min(MIN_INTENSITY).max(MAX_INTENSITY);

export type Intensity = z.infer<typeof intensitySchema>;

export const INTENSITIES: readonly Intensity[] = Array.from(
	{ length: MAX_INTENSITY - MIN_INTENSITY + 1 },
	(_, offset) => MIN_INTENSITY + offset,
);
