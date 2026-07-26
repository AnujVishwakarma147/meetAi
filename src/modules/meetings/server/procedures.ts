import { TRPCError } from "@trpc/server";
import { and, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { agents, meetings } from "@/db/schema";
import { createTRPCRouter, protectedProcedure } from "@/trpc/init";

import {
  createMeetingSchema,
  meetingIdSchema,
  updateMeetingSchema,
} from "../schemas";

const ensureOwnedAgent = async (agentId: string, userId: string) => {
  const [agent] = await db
    .select({ id: agents.id })
    .from(agents)
    .where(and(eq(agents.id, agentId), eq(agents.userId, userId)))
    .limit(1);

  if (!agent) {
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "Selected agent was not found.",
    });
  }
};

export const meetingsRouter = createTRPCRouter({
  create: protectedProcedure
    .input(createMeetingSchema)
    .mutation(async ({ ctx, input }) => {
      await ensureOwnedAgent(input.agentId, ctx.session.user.id);

      const [createdMeeting] = await db
        .insert(meetings)
        .values({
          agentId: input.agentId,
          name: input.name,
          userId: ctx.session.user.id,
        })
        .returning();

      return createdMeeting;
    }),
  getMany: protectedProcedure.query(async ({ ctx }) => {
    return db
      .select({
        agentId: meetings.agentId,
        agentName: agents.name,
        createdAt: meetings.createdAt,
        endedAt: meetings.endedAt,
        id: meetings.id,
        name: meetings.name,
        recordingUrl: meetings.recordingUrl,
        startedAt: meetings.startedAt,
        status: meetings.status,
        summary: meetings.summary,
        transcriptUrl: meetings.transcriptUrl,
        updatedAt: meetings.updatedAt,
        userId: meetings.userId,
      })
      .from(meetings)
      .innerJoin(agents, eq(meetings.agentId, agents.id))
      .where(
        and(
          eq(meetings.userId, ctx.session.user.id),
          eq(agents.userId, ctx.session.user.id),
        ),
      )
      .orderBy(desc(meetings.createdAt));
  }),
  getOne: protectedProcedure
    .input(meetingIdSchema)
    .query(async ({ ctx, input }) => {
      const [meeting] = await db
        .select({
          agentId: meetings.agentId,
          agentName: agents.name,
          createdAt: meetings.createdAt,
          endedAt: meetings.endedAt,
          id: meetings.id,
          name: meetings.name,
          recordingUrl: meetings.recordingUrl,
          startedAt: meetings.startedAt,
          status: meetings.status,
          summary: meetings.summary,
          transcriptUrl: meetings.transcriptUrl,
          updatedAt: meetings.updatedAt,
          userId: meetings.userId,
        })
        .from(meetings)
        .innerJoin(agents, eq(meetings.agentId, agents.id))
        .where(
          and(
            eq(meetings.id, input.id),
            eq(meetings.userId, ctx.session.user.id),
            eq(agents.userId, ctx.session.user.id),
          ),
        )
        .limit(1);

      if (!meeting) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Meeting not found.",
        });
      }

      return meeting;
    }),
  update: protectedProcedure
    .input(updateMeetingSchema)
    .mutation(async ({ ctx, input }) => {
      await ensureOwnedAgent(input.agentId, ctx.session.user.id);

      const [updatedMeeting] = await db
        .update(meetings)
        .set({
          agentId: input.agentId,
          name: input.name,
          status: input.status,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(meetings.id, input.id),
            eq(meetings.userId, ctx.session.user.id),
          ),
        )
        .returning();

      if (!updatedMeeting) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Meeting not found.",
        });
      }

      return updatedMeeting;
    }),
  remove: protectedProcedure
    .input(meetingIdSchema)
    .mutation(async ({ ctx, input }) => {
      const [deletedMeeting] = await db
        .delete(meetings)
        .where(
          and(
            eq(meetings.id, input.id),
            eq(meetings.userId, ctx.session.user.id),
          ),
        )
        .returning();

      if (!deletedMeeting) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Meeting not found.",
        });
      }

      return deletedMeeting;
    }),
});
