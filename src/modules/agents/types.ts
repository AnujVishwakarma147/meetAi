import type { z } from "zod";

import type { createAgentSchema } from "./schemas";

export type CreateAgentInput = z.infer<typeof createAgentSchema>;
