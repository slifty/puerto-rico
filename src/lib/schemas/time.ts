import { z } from "zod";

export const timeSchema = z.enum(["morning", "afternoon", "evening"]);

export const timesSchema = z
	.array(timeSchema)
	.min(1)
	.refine((times) => new Set(times).size === times.length, {
		error: "Times must not repeat",
	});

export type Time = z.infer<typeof timeSchema>;
