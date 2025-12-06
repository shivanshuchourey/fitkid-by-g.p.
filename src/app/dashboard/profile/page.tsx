
"use client";

import { useEffect, useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { User, ShieldCheck, HeartPulse, ChevronRight, Loader2, Lock, Unlock } from "lucide-react";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useFirestore, useUser, useAuth, useMemoFirebase } from "@/firebase";
import { useToast } from "@/hooks/use-toast";
import { updateStudent } from "@/firebase/firestore/students";
import { StudentSchema } from "@/lib/types";
import type { Student } from "@/lib/types";
import { EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { useCollection } from "@/firebase/firestore/use-collection";
import { collection, query, where } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";

// We can omit fields that are auto-generated or not set at registration
const ProfileSchema = StudentSchema.omit({ 
    id: true, 
    fitnessScore: true, 
    caloriesBurned: true, 
    classroomId: true,
    parentId: true,
    injuryReports: true,
    attendance: true,
    performance: true,
    avatar: true,
});

type ProfileFormValues = z.infer<typeof ProfileSchema>;

export default function ProfilePage() {
  const firestore = useFirestore();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [password, setPassword] = useState("");
  const [student, setStudent] = useState<Student | null>(null);

  const studentsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, "students"), where("parentId", "==", user.uid));
  }, [firestore, user]);

  const { data: studentsData, isLoading: isLoadingStudents } = useCollection<Student>(studentsQuery);

  useEffect(() => {
    if (studentsData && studentsData.length > 0) {
      setStudent(studentsData[0]);
    }
  }, [studentsData]);
  
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(ProfileSchema),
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

  useEffect(() => {
    if (student) {
      form.reset({
        fullName: student.fullName || "",
        dob: student.dob || "",
        gender: student.gender as "male" | "female" | "other" | undefined,
        class: student.class || "",
        rollNo: student.rollNo || "",
        schoolId: student.schoolId || "",
        guardianName: student.guardianName || "",
        mobile: student.mobile || "",
        email: student.email || "",
        address: student.address || "",
        emergencyContact: student.emergencyContact || "",
        height: student.height || 0,
        weight: student.weight || 0,
        medicalNotes: student.medicalNotes || "",
        sportsPreference: student.sportsPreference || "",
      });
    }
  }, [student, form]);

  const { isSubmitting } = form.formState;

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth?.currentUser || !auth.currentUser.email) {
      toast({ variant: "destructive", title: "Error", description: "You are not properly signed in."});
      return;
    }

    setIsUnlocking(true);
    try {
      const credential = EmailAuthProvider.credential(auth.currentUser.email, password);
      await reauthenticateWithCredential(auth.currentUser, credential);
      setIsUnlocked(true);
      toast({ title: "Unlocked!", description: "You can now edit the profile." });
    } catch (error) {
      toast({ variant: "destructive", title: "Authentication Failed", description: "The password you entered is incorrect." });
    } finally {
      setIsUnlocking(false);
      setPassword("");
    }
  };

  const onSubmit: SubmitHandler<ProfileFormValues> = async (data) => {
    if (!firestore || !student) {
      toast({ variant: "destructive", title: "Error", description: "Could not connect to the database or find student data." });
      return;
    }
    
    const updatedData: Partial<Student> = {
      ...data,
      height: Number(data.height) || 0,
      weight: Number(data.weight) || 0,
    };

    try {
      await updateStudent(firestore, student.id, updatedData);
      toast({
        title: "Profile Updated",
        description: `${data.fullName}'s profile has been successfully updated.`,
      });
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Update Failed",
        description: "An error occurred while saving the profile. Check console for details.",
      });
    }
  };

  if (isUserLoading || isLoadingStudents) {
    return (
        <div className="space-y-4">
            <Skeleton className="h-10 w-1/4" />
            <Skeleton className="h-6 w-1/2" />
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-1/3" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
            </Card>
        </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="flex flex-col gap-8 max-w-xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Lock className="h-8 w-8" />
            Unlock Profile
          </h1>
          <p className="text-muted-foreground">
            For your security, please enter your password to make changes.
          </p>
        </div>
        <Card>
            <form onSubmit={handleUnlock}>
                <CardHeader>
                    <CardTitle>Re-authenticate</CardTitle>
                    <CardDescription>Enter your password to unlock profile editing.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input 
                            id="password" 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required 
                        />
                    </div>
                </CardContent>
                <CardContent>
                    <Button type="submit" className="w-full" disabled={isUnlocking}>
                        {isUnlocking ? (
                            <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Unlocking...</>
                        ) : (
                            <><Unlock className="mr-2 h-4 w-4"/> Unlock</>
                        )}
                    </Button>
                </CardContent>
            </form>
        </Card>
      </div>
    );
  }


  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <User className="h-8 w-8" />
          Edit Student Profile
        </h1>
        <p className="text-muted-foreground">
          Update the profile information for {student?.fullName}.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="text-primary" />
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
                    <Select onValueChange={field.onChange} value={field.value}>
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
              <div className="grid grid-cols-2 gap-4">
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
                            <Input placeholder="e.g. 21" {...field} />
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
                      <Input placeholder="Enter school registration number" {...field} />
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
                      <Textarea placeholder="Enter home address (optional, for emergencies)" {...field} />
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
                      <Input type="tel" placeholder="Enter another emergency number" {...field} />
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
              <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="height"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Height (cm)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g. 140" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} />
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
                            <Input type="number" placeholder="e.g. 35" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} />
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
                      <Textarea placeholder="e.g. Asthma, heart issue, injury history" {...field} />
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
                      <Input placeholder="Which sport does the child want to learn?" {...field} />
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
                    Saving Changes...
                </>
             ) : (
                <>
                    Save Changes
                    <ChevronRight className="ml-2 h-5 w-5" />
                </>
             )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
