
import { z } from "zod";

export const StudentSchema = z.object({
  id: z.string(),
  fullName: z.string().min(1, "Full name is required"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female", "other"]),
  class: z.string().min(1, "Class is required"),
  rollNo: z.string().optional(),
  schoolId: z.string().optional(),
  guardianName: z.string().min(1, "Guardian name is required"),
  mobile: z.string().min(10, "A valid mobile number is required"),
  email: z.string().email("A valid email is required"),
  address: z.string().optional(),
  emergencyContact: z.string().optional(),
  height: z.number().positive().optional(),
  weight: z.number().positive().optional(),
  medicalNotes: z.string().optional(),
  sportsPreference: z.string().optional(),
  comprehensiveFitnessScore: z.number().optional(),
  cardioEndurance: z.number().optional(),
  muscularStrength: z.number().optional(),
  muscleEndurance: z.number().optional(),
  flexibility: z.number().optional(),
  agilityBalance: z.number().optional(),
  bodyComposition: z.number().optional(),
  caloriesBurned: z.number().optional(),
  attendance: z.number().optional(),
  performance: z.enum(["excellent", "good", "average", "needs-improvement"]).optional(),
  injuryReports: z.string().optional(),
  avatar: z.string().optional(),
  classroomId: z.string(),
  parentId: z.string(),
});

export type Student = z.infer<typeof StudentSchema>;


export const StorySchema = z.object({
  id: z.string(),
  studentId: z.string(),
  parentId: z.string(),
  title: z.string(),
  imageUrl: z.string(),
  aiHint: z.string().optional(),
  timestamp: z.string(), // Using ISO string for timestamps
});

export type Story = z.infer<typeof StorySchema>;
