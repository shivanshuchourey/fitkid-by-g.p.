
"use client";

import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, useMemo, useState } from "react";
import { collection, query, where, limit, doc } from "firebase/firestore";
import { useFirestore, useUser, useDoc, useMemoFirebase, useCollection } from "@/firebase";
import { updateStudent } from "@/firebase/firestore/students";
import { StudentSchema, type Student } from "@/lib/types";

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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User as UserIcon, ShieldCheck, HeartPulse, BookOpen, Upload, Loader2, Save } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

// We can make all fields optional for the update form
const ProfileUpdateSchema = StudentSchema.partial();
type ProfileUpdateFormValues = z.infer<typeof ProfileUpdateSchema>;

export default function EditProfilePage() {
  const { user, isUserLoading: isAuthLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [studentId, setStudentId] = useState<string | null>(null);
  
  // This query finds the student document associated with the logged-in parent.
  const studentQuery = useMemoFirebase(
    () => (user && firestore) ? query(collection(firestore, 'students'), where('parentId', '==', user.uid), limit(1)) : null,
    [firestore, user]
  );
  
  const { data: students, isLoading: isStudentListLoading, error: studentListError } = useCollection<Student>(studentQuery);

  useEffect(() => {
    if (students && students.length > 0) {
      setStudentId(students[0].id);
    }
  }, [students]);

  // This hook fetches the specific student document using its ID once it's found.
  const studentDocRef = useMemoFirebase(
    () => (firestore && studentId) ? doc(firestore, 'students', studentId) : null,
    [firestore, studentId]
  );
  const { data: student, isLoading: isStudentDocLoading, error: studentDocError } = useDoc<Student>(studentDocRef);

  const form = useForm<ProfileUpdateFormValues>({
    resolver: zodResolver(ProfileUpdateSchema),
    defaultValues: {},
  });

  // When the student data loads, reset the form with the current values.
  useEffect(() => {
    if (student) {
      form.reset(student);
    }
  }, [student, form]);

  const onSubmit: SubmitHandler<ProfileUpdateFormValues> = (data) => {
    if (!firestore || !studentId) {
      toast({ variant: "destructive", title: "Error", description: "Cannot update profile right now." });
      return;
    }
    
    // Filter out undefined values so we only update fields that have changed.
    const updates = Object.fromEntries(
      Object.entries(data).filter(([_, v]) => v !== undefined)
    );
    
    // Call the non-blocking update function
    updateStudent(firestore, studentId, updates);
    toast({
        title: "Profile Updated",
        description: "Your child's profile has been successfully updated.",
    });
  };
  
  const isLoading = isAuthLoading || isStudentListLoading || (studentId !== null && isStudentDocLoading);
  const queryError = studentListError || studentDocError;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Loading Profile...</p>
      </div>
    );
  }
  
  if (queryError) {
     return (
        <Card className="text-center">
            <CardHeader><CardTitle>Error Loading Profile</CardTitle></CardHeader>
            <CardContent>
                <p className="text-destructive mb-4">There was a problem fetching the student profile due to a permission error.</p>
                <p className="text-muted-foreground">Please ensure you have completed the student registration. If you have, our security rules might still be preventing access.</p>
            </CardContent>
        </Card>
     );
  }

  if (!student && !isLoading) {
    return (
        <Card className="text-center">
            <CardHeader>
                <CardTitle>No Student Profile Found</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Please complete the student registration first.</p>
                 <Button asChild className="mt-4">
                    <a href="/dashboard/registration">Go to Registration</a>
                </Button>
            </CardContent>
        </Card>
    );
  }

  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <UserIcon className="h-8 w-8" />
          Edit Student Profile
        </h1>
        <p className="text-muted-foreground">
          View and edit your child's information.
        </p>
      </div>

       <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
                <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
                    <div className="relative">
                        <Avatar className="w-24 h-24 border-4 border-primary/20">
                            <AvatarImage src={student?.avatar || "https://placehold.co/100x100.png"} alt={student?.fullName} data-ai-hint="person child" />
                            <AvatarFallback>{student?.fullName?.charAt(0) || 'S'}</AvatarFallback>
                        </Avatar>
                        <Button size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8">
                            <Upload className="h-4 w-4"/>
                            <Input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                        </Button>
                    </div>
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-bold">{student?.fullName}</h2>
                        <p className="text-muted-foreground">{student?.class ? `Class ${student.class}` : ''} {student?.rollNo ? `| Roll no. ${student.rollNo}` : ''}</p>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="profile">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="profile"> <UserIcon className="mr-2"/> Personal Details</TabsTrigger>
                    <TabsTrigger value="health"><HeartPulse className="mr-2"/> Health & Sports</TabsTrigger>
                    <TabsTrigger value="academics"><BookOpen className="mr-2"/>Academics</TabsTrigger>
                </TabsList>
                
                <TabsContent value="profile" className="mt-6">
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><ShieldCheck className="text-primary"/> Guardian & Contact</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField name="fullName" control={form.control} render={({field}) => <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                            <FormField name="dob" control={form.control} render={({field}) => <FormItem><FormLabel>Date of Birth</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>} />
                            <FormField name="gender" control={form.control} render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Gender</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="male">Male</SelectItem>
                                        <SelectItem value="female">Female</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                            <FormField name="guardianName" control={form.control} render={({field}) => <FormItem><FormLabel>Guardian Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                            <FormField name="mobile" control={form.control} render={({field}) => <FormItem><FormLabel>Mobile Number</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>} />
                            <FormField name="email" control={form.control} render={({field}) => <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>} />
                            <FormField name="address" control={form.control} render={({field}) => <FormItem className="md:col-span-2"><FormLabel>Address</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>} />
                            <FormField name="emergencyContact" control={form.control} render={({field}) => <FormItem><FormLabel>Emergency Contact</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>} />
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="health" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><HeartPulse className="text-primary"/> Health & Sports Profile</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <div className="space-y-2">
                                <Label>Fitness Score</Label>
                                <Progress value={(student?.fitnessScore || 0) / 10} />
                                <p className="text-sm text-muted-foreground text-center">{student?.fitnessScore || 0} / 1000 Points</p>
                            </div>
                             <div className="space-y-2">
                                <Label>Calories Burned (Today)</Label>
                                <Progress value={(student?.caloriesBurned || 0) / 5} />
                                <p className="text-sm text-muted-foreground text-center">{student?.caloriesBurned || 0} / 500 kcal</p>
                            </div>
                            <FormField name="height" control={form.control} render={({field}) => <FormItem><FormLabel>Height (cm)</FormLabel><FormControl><Input type="number" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>} />
                            <FormField name="weight" control={form.control} render={({field}) => <FormItem><FormLabel>Weight (kg)</FormLabel><FormControl><Input type="number" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>} />
                            <FormField name="medicalNotes" control={form.control} render={({field}) => <FormItem className="md:col-span-2"><FormLabel>Medical Notes / Allergies</FormLabel><FormControl><Textarea {...field} placeholder="e.g., Peanut allergy, asthma" /></FormControl><FormMessage /></FormItem>} />
                            <FormField name="sportsPreference" control={form.control} render={({field}) => <FormItem><FormLabel>Sports Preference</FormLabel><FormControl><Input {...field} placeholder="e.g., Soccer, Gymnastics" /></FormControl><FormMessage /></FormItem>} />
                            <FormField name="injuryReports" control={form.control} render={({field}) => <FormItem className="md:col-span-2"><FormLabel>Injury Reports</FormLabel><FormControl><Textarea {...field} placeholder="Log any injuries here..." /></FormControl><FormMessage /></FormItem>} />
                        </CardContent>
                    </Card>
                </TabsContent>

                 <TabsContent value="academics" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><BookOpen className="text-primary"/> Academic & School Details</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <FormField name="class" control={form.control} render={({field}) => <FormItem><FormLabel>Class</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                             <FormField name="rollNo" control={form.control} render={({field}) => <FormItem><FormLabel>Roll Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                             <FormField name="schoolId" control={form.control} render={({field}) => <FormItem><FormLabel>School ID</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                             <FormField name="attendance" control={form.control} render={({field}) => <FormItem><FormLabel>Attendance (%)</FormLabel><FormControl><Input type="number" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>} />
                             <FormField name="performance" control={form.control} render={({ field }) => (
                                <FormItem className="md:col-span-2">
                                    <FormLabel>Teacher's Performance Assessment</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select performance level" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="excellent">Excellent</SelectItem>
                                        <SelectItem value="good">Good</SelectItem>
                                        <SelectItem value="average">Average</SelectItem>
                                        <SelectItem value="needs-improvement">Needs Improvement</SelectItem>
                                    </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                        </CardContent>
                    </Card>
                </TabsContent>

            </Tabs>
             <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
             {form.formState.isSubmitting ? (
                <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Saving...
                </>
             ) : (
                <>
                    <Save className="mr-2 h-5 w-5" />
                    Save Changes
                </>
             )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
