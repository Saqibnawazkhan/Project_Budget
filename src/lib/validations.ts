import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const projectSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  description: z.string().optional(),
  budgetTotal: z.number().positive("Budget must be greater than 0"),
  currency: z.string(),
  startDate: z.date().optional().nullable(),
  endDate: z.date().optional().nullable(),
  status: z.enum(["DRAFT", "ACTIVE", "COMPLETED", "ARCHIVED"]),
});

export const projectFormSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  description: z.string().optional(),
  budgetTotal: z.number().positive("Budget must be greater than 0"),
  currency: z.string().optional(),
  startDate: z.date().optional().nullable(),
  endDate: z.date().optional().nullable(),
  status: z.enum(["DRAFT", "ACTIVE", "COMPLETED", "ARCHIVED"]).optional(),
});

export const phaseSchema = z.object({
  name: z.string().min(1, "Phase name is required"),
  plannedAllocation: z.number().min(0).optional().nullable(),
  orderIndex: z.number().default(0),
  startDate: z.date().optional().nullable(),
  endDate: z.date().optional().nullable(),
  notes: z.string().optional(),
});

export const costEntrySchema = z.object({
  phaseId: z.string().min(1, "Phase is required"),
  entryDate: z.date(),
  amount: z.number().positive("Amount must be greater than 0"),
  entryType: z.enum(["PLANNED", "ACTUAL"]),
  category: z.enum(["LABOR", "TOOLS", "CLOUD", "VENDOR", "MISC"]).optional().nullable(),
  notes: z.string().optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type ProjectFormInput = z.infer<typeof projectFormSchema>;
export type PhaseInput = z.infer<typeof phaseSchema>;
export type CostEntryInput = z.infer<typeof costEntrySchema>;
