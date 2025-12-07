import { z } from "zod";

export const syllabusResultSchema = z.object({
  instructorInfo: z.object({
    name: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    department: z.string().optional(),
  }).optional(),
  officeHours: z.array(z.object({
    day: z.string().optional(),
    time: z.string().optional(),
    location: z.string().optional(),
  })).optional(),
  gradingBreakdown: z.array(z.object({
    component: z.string(),
    percentage: z.string(),
  })).optional(),
  majorDeadlines: z.array(z.object({
    title: z.string(),
    date: z.string(),
    description: z.string().optional(),
  })).optional(),
  weeklyTopics: z.array(z.object({
    week: z.string(),
    topic: z.string(),
    readings: z.string().optional(),
  })).optional(),
  coursePolicies: z.array(z.object({
    title: z.string(),
    description: z.string(),
  })).optional(),
});

export type SyllabusResult = z.infer<typeof syllabusResultSchema>;

export const extractRequestSchema = z.object({
  text: z.string().min(1, "Syllabus text is required"),
});

export type ExtractRequest = z.infer<typeof extractRequestSchema>;

export const extractResponseSchema = z.object({
  success: z.boolean(),
  data: syllabusResultSchema.optional(),
  error: z.string().optional(),
});

export type ExtractResponse = z.infer<typeof extractResponseSchema>;
