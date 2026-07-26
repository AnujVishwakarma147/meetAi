import { z } from "zod";

export const meetingStatusSchema = z.enum([
  "upcoming",
  "active",
  "completed",
  "processing",
  "cancelled",
]);

export const meetingIdSchema = z.object({
  id: z.string().trim().min(1, "Meeting id is required"),
});

export const createMeetingSchema = z.object({
  agentId: z.string().trim().min(1, "Please select an agent"),
  name: z
    .string()
    .trim()
    .min(1, "Meeting name is required")
    .max(120, "Meeting name must be 120 characters or fewer"),
});

export const meetingFormSchema = createMeetingSchema.extend({
  status: meetingStatusSchema,
});

export const updateMeetingSchema = meetingFormSchema.extend({
  id: meetingIdSchema.shape.id,
});
