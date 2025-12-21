
"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { UserPlus, ShieldCheck, HeartPulse, ChevronRight, Loader2 } from "lucide-react";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useFirestore, useAuth } from "@/firebase";
import { useToast } from "@/hooks/use-toast";
import { addStudent } from "@/firebase/firestore/students";
import { StudentSchema } from "@/lib/types";
import type { Student } from "@/lib/types";

// We can omit fields that are auto-generated or not set at registration
const RegistrationSchema = StudentSchema.omit({ 
    id: true, 
    comprehensiveFitnessScore: true, 
    caloriesBurned: true, 
    classroomId: true, // Will be assigned by teacher
    parentId: true, // Will be assigned based on creator
    injuryReports: true,
    attendance: true,
    performance: true,
    avatar: true,
    cardioEndurance: true,
    muscularStrength: true,
    muscleEndurance: true,
    flexibility: true,
    agilityBalance: true,
    bodyComposition: true,
});

type RegistrationFormValues = z.infer<typeof RegistrationSchema>;

export default function RegistrationPage() {
  const firestore = useFirestore();
  const auth = useAuth();
  const { toast } = useToast();
  
  const form = useForm<RegistrationFormValues>({
    resolver: zodResolver(RegistrationSchema),
    defaultValues: {
      fullName: "",
      dob: "",
      gender: undefined,
      class: "",
      rollNo: "",
      schoolId: "",
      guardianName: "",
      mobile: "",
      email: "",
      address: "",
      emergencyContact: "",
      height: 0,
      weight: 0,
      medicalNotes: "",
      sportsPreference: "",
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<RegistrationFormValues> = async (data) => {
    if (!firestore || !auth?.currentUser) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not connect to the database. Please try again.",
      });
      return;
    }
    
    // Enrich student data with parent/teacher ID and default values
    const studentData: Omit<Student, 'id'> = {
      ...data,
      parentId: auth.currentUser.uid,
      classroomId: "default-classroom", // Placeholder
      caloriesBurned: 0,
      comprehensiveFitnessScore: 0,
      cardioEndurance: 0,
      muscularStrength: 0,
      muscleEndurance: 0,
      flexibility: 0,
      agilityBalance: 0,
      bodyComposition: 0,
      avatar: `https://api.dicebear.com/8.x/adventurer/svg?seed=${data.fullName}`,
      height: Number(data.height) || 0,
      weight: Number(data.weight) || 0,
      rollNo: data.rollNo || "",
      schoolId: data.schoolId || "",
      address: data.address || "",
      emergencyContact: data.emergencyContact || "",
      medicalNotes: data.medicalNotes || "",
      sportsPreference: data.sportsPreference || "",
      performance: data.performance || "average",
      injuryReports: data.injuryReports || "",
      attendance: data.attendance || 0,
    };

    try {
      // addStudent is non-blocking, so we don't await it here.
      // It handles its own errors internally.
      addStudent(firestore, studentData);

      toast({
        title: "Registration Submitted",
        description: `${data.fullName} is being added as a new student.`,
      });
      form.reset();
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Registration Failed",
        description: "An unexpected error occurred. Check the console for details.",
      });
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <UserPlus className="h-8 w-8" />
          Student Registration
        </h1>
        <p className="text-muted-foreground">
          Create a new student profile. All fields are required.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="text-primary" />
                Student Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>नाम (Full Name)</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="dob"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>जन्मतिथि (Date of Birth)</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormDescription>Training level will be decided based on age.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>लिंग (Gender)</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                       <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex flex-col gap-4">
                <FormField
                    control={form.control}
                    name="class"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>कक्षा (Class)</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. 4th" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="rollNo"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>रोल नंबर (Roll no.)</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. 21" {...field} value={field.value ?? ''}/>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
              <FormField
                control={form.control}
                name="schoolId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>School ID / Registration no.</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter school registration number" {...field} value={field.value ?? ''}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="text-primary" />
                Guardian & Contact Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="guardianName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Parent / Guardian का नाम</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter parent/guardian name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mobile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mobile Number</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="Enter mobile number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="Enter email address" {...field} />
                    </FormControl>
                     <FormDescription>Used for OTP login, communication, and consent.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>घर का पता (Home Address)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter home address (optional, for emergencies)" {...field} value={field.value ?? ''} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="emergencyContact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Emergency Contact</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="Enter another emergency number" {...field} value={field.value ?? ''}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HeartPulse className="text-primary" />
                Sports & Health Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col gap-4">
                <FormField
                    control={form.control}
                    name="height"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Height (cm)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g. 140" {...field} onChange={e => field.onChange(e.target.valueAsNumber || 0)} value={field.value ?? 0} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="weight"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Weight (kg)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g. 35" {...field} onChange={e => field.onChange(e.target.valueAsNumber || 0)} value={field.value ?? 0} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
              <FormField
                control={form.control}
                name="medicalNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Medical notes / Allergies / Special Conditions</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g. Asthma, heart issue, injury history" {...field} value={field.value ?? ''}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sportsPreference"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sports Preference / Skills</FormLabel>
                    <FormControl>
                      <Input placeholder="Which sport does the child want to learn?" {...field} value={field.value ?? ''}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
             {isSubmitting ? (
                <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting...
                </>
             ) : (
                <>
                    Submit Registration
                    <ChevronRight className="ml-2 h-5 w-5" />
                </>
             )}
          </Button>
        </form>
      </Form>
    </div>
  );
}

    