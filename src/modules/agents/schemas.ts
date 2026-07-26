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

export const agentIdSchema = z.object({
  id: z.string().trim().min(1, "Agent id is required"),
});

export const updateAgentSchema = createAgentSchema.extend({
  id: agentIdSchema.shape.id,
});
