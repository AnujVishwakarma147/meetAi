import type { z } from "zod";

import type {
  createMeetingSchema,
  meetingFormSchema,
  meetingStatusSchema,
  updateMeetingSchema,
} from "./schemas";

export type CreateMeetingInput = z.infer<typeof createMeetingSchema>;
export type MeetingFormInput = z.infer<typeof meetingFormSchema>;
export type MeetingStatus = z.infer<typeof meetingStatusSchema>;
export type UpdateMeetingInput = z.infer<typeof updateMeetingSchema>;
