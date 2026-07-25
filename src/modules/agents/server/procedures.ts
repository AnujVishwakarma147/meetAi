import { desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { agents } from "@/db/schema";
import { createTRPCRouter, protectedProcedure } from "@/trpc/init";

import { createAgentSchema } from "../schemas";

export const agentsRouter = createTRPCRouter({
  create: protectedProcedure
    .input(createAgentSchema)
    .mutation(async ({ ctx, input }) => {
      const [createdAgent] = await db
        .insert(agents)
        .values({
          name: input.name,
          instructions: input.instructions,
          userId: ctx.session.user.id,
        })
        .returning();

      return createdAgent;
    }),
  getMany: protectedProcedure.query(async ({ ctx }) => {
    return db
      .select()
      .from(agents)
      .where(eq(agents.userId, ctx.session.user.id))
      .orderBy(desc(agents.createdAt));
  }),
});
