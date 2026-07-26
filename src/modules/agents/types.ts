import type { z } from "zod";

import type { createAgentSchema, updateAgentSchema } from "./schemas";

export type CreateAgentInput = z.infer<typeof createAgentSchema>;
export type UpdateAgentInput = z.infer<typeof updateAgentSchema>;
