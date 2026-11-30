import { z } from "zod";

const MIN_INTENSITY = 1;
export const MAX_INTENSITY = 4;

export const intensitySchema = z.int().min(MIN_INTENSITY).max(MAX_INTENSITY);

export type Intensity = z.infer<typeof intensitySchema>;
