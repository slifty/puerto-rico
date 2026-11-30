import { z } from "zod";
import { activityTypeSchema } from "./activity-type.ts";
import { durationSchema } from "./duration.ts";
import { intensitySchema } from "./intensity.ts";
import { regionSchema } from "./region.ts";
import { timesSchema } from "./time.ts";

const webUrlSchema = z.url({ protocol: /^https?$/v });

export const activitySchema = z.strictObject({
	name: z.string().min(1),
	description: z.string().min(1),
	url: webUrlSchema.optional(),
	region: regionSchema,
	estimatedCostDollars: z.int().nonnegative(),
	intensity: intensitySchema,
	type: activityTypeSchema,
	duration: durationSchema,
	times: timesSchema,
	season: z.string().min(1).optional(),
});

export type Activity = z.infer<typeof activitySchema>;
