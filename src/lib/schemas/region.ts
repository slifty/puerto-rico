import { z } from "zod";

export const regionSchema = z.enum([
	"metro",
	"north",
	"south",
	"east",
	"west",
	"central-mountains",
	"vieques-and-culebra",
	"anywhere",
]);

export type Region = z.infer<typeof regionSchema>;
