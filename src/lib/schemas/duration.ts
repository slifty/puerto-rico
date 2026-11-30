import { z } from "zod";

export const durationSchema = z.enum(["quarter-day", "half-day", "full-day"]);

export type Duration = z.infer<typeof durationSchema>;
