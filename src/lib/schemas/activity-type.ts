import { z } from "zod";

export const activityTypeSchema = z.enum([
	"nature",
	"water",
	"food",
	"home",
	"culture",
	"entertainment",
	"shopping",
]);

export type ActivityType = z.infer<typeof activityTypeSchema>;
