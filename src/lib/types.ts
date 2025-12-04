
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
  fitnessScore: z.number().optional(),
  caloriesBurned: z.number().optional(),
  attendance: z.number().optional(),
  performance: z.enum(["excellent", "good", "average", "needs-improvement"]).optional(),
  injuryReports: z.string().optional(),
a  avatar: z.string().optional(),
  classroomId: z.string(),
  parentId: z.string(),
});

export type Student = z.infer<typeof StudentSchema>;
