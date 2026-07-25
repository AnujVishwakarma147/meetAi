import { z } from "zod";

export const createAgentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Agent name is required")
    .max(80, "Agent name must be 80 characters or fewer"),
  instructions: z
    .string()
    .trim()
    .min(10, "Instructions must be at least 10 characters")
    .max(2_000, "Instructions must be 2,000 characters or fewer"),
});
