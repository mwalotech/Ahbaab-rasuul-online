import { z } from "zod";

// Messages are translation keys resolved by the UI ("required", "invalidEmail", "tooShort").
export const loginSchema = z.object({
  identifier: z.string().trim().min(1, "required"),
  password: z.string().min(1, "required"),
});
export const contactSchema = z.object({
  name: z.string().trim().min(1, "required"),
  email: z.string().trim().min(1, "required").email("invalidEmail"),
  subject: z.string().trim().min(1, "required"),
  message: z.string().trim().min(10, "tooShort"),
});
export const feedbackSchema = z.object({
  type: z.enum(["idea", "problem", "praise"]),
  message: z.string().trim().min(10, "tooShort"),
});
export const itemSchema = z.object({
  title: z.string().trim().min(1, "required"),
  category: z.string().trim().min(1, "required"),
});
export type LoginValues = z.infer<typeof loginSchema>;
export type ContactValues = z.infer<typeof contactSchema>;
export type FeedbackValues = z.infer<typeof feedbackSchema>;
export type ItemValues = z.infer<typeof itemSchema>;
