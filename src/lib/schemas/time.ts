import { z } from "zod";

export const timeSchema = z.enum(["morning", "afternoon", "evening", "any"]);

export type Time = z.infer<typeof timeSchema>;
