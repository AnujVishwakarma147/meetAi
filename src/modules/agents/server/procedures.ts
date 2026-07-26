import { TRPCError } from "@trpc/server";
import { and, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { agents } from "@/db/schema";
import { createTRPCRouter, protectedProcedure } from "@/trpc/init";

import {
  agentIdSchema,
  createAgentSchema,
  updateAgentSchema,
} from "../schemas";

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
  getOne: protectedProcedure
    .input(agentIdSchema)
    .query(async ({ ctx, input }) => {
      const [agent] = await db
        .select()
        .from(agents)
        .where(
          and(
            eq(agents.id, input.id),
            eq(agents.userId, ctx.session.user.id),
          ),
        )
        .limit(1);

      if (!agent) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Agent not found.",
        });
      }

      return agent;
    }),
  update: protectedProcedure
    .input(updateAgentSchema)
    .mutation(async ({ ctx, input }) => {
      const [updatedAgent] = await db
        .update(agents)
        .set({
          name: input.name,
          instructions: input.instructions,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(agents.id, input.id),
            eq(agents.userId, ctx.session.user.id),
          ),
        )
        .returning();

      if (!updatedAgent) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Agent not found.",
        });
      }

      return updatedAgent;
    }),
  remove: protectedProcedure
    .input(agentIdSchema)
    .mutation(async ({ ctx, input }) => {
      const [deletedAgent] = await db
        .delete(agents)
        .where(
          and(
            eq(agents.id, input.id),
            eq(agents.userId, ctx.session.user.id),
          ),
        )
        .returning();

      if (!deletedAgent) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Agent not found.",
        });
      }

      return deletedAgent;
    }),
});
