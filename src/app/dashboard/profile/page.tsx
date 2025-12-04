
"use client";

import { useState, useEffect, useMemo } from "react";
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
import { User, ShieldCheck, HeartPulse, Save, Camera, Trash2, UserPlus, Users } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { useAuth, useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import type { Student } from "@/lib/types";
import { updateStudent, deleteStudent } from "@/firebase/firestore/students";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import Link from "next/link";


export default function ProfilePage() {
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user } = useUser();

  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [profileData, setProfileData] = useState<Partial<Student>>({});

  const studentsQuery = useMemoFirebase(() => {
      if (!firestore || !user) return null;
      // In a real app, you would check if the user is a teacher.
      // If they are a parent, you query for students where parentId matches their UID.
      // This enforces the security rule.
      return query(collection(firestore, "students"), where("parentId", "==", user.uid));
  }, [firestore, user]);

  const { data: students, isLoading: isLoadingStudents } = useCollection<Student>(studentsQuery);

  useEffect(() => {
    if (students && students.length > 0 && !selectedStudentId) {
      const firstStudentId = students[0].id;
      setSelectedStudentId(firstStudentId);
      setProfileData(students[0]);
    } else if (students && selectedStudentId) {
      const selected = students.find(s => s.id === selectedStudentId);
      setProfileData(selected || {});
    }
  }, [students, selectedStudentId]);

  const handleStudentSelect = (studentId: string) => {
    setSelectedStudentId(studentId);
    const selected = students?.find(s => s.id === studentId);
    setProfileData(selected || {});
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setProfileData((prev) => ({ ...prev, [id]: value }));
  };
  
  const handleSelectChange = (id: string, value: string) => {
    setProfileData((prev) => ({ ...prev, [id]: value }));
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData((prev) => ({ ...prev, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !profileData.id) return;

    updateStudent(firestore, profileData.id, profileData)
      .then(() => {
        toast({
          title: "Profile Updated",
          description: `${profileData.fullName || 'Student'}'s profile has been saved.`,
        });
      })
      .catch((err) => {
         toast({
          variant: "destructive",
          title: "Update Failed",
          description: err.message || "Could not update student profile.",
        });
      });
  };

  const handleDelete = () => {
    if (!firestore || !profileData.id) return;
    
    const studentName = profileData.fullName;
    deleteStudent(firestore, profileData.id)
      .then(() => {
        toast({
          title: "Student Deleted",
          description: `${studentName || 'Student'} has been removed.`,
        });
        setSelectedStudentId('');
        setProfileData({});
      })
      .catch((err) => {
        toast({
          variant: "destructive",
          title: "Delete Failed",
          description: err.message || "Could not delete student.",
        });
      });
  };

  if (isLoadingStudents) {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                <User className="h-8 w-8" />
                Manage Profiles
                </h1>
                <p className="text-muted-foreground">
                Loading student data...
                </p>
            </div>
        </div>
    )
  }

  if (!students || students.length === 0) {
     return (
        <div className="flex flex-col gap-8 items-center justify-center text-center h-[60vh]">
            <Users className="h-24 w-24 text-muted-foreground" />
            <h2 className="text-2xl font-bold">No Students Found</h2>
            <p className="text-muted-foreground max-w-sm">
                You haven't registered any students yet. Get started by adding a new student to your roster.
            </p>
            <Button asChild>
                <Link href="/dashboard/registration">
                    <UserPlus className="mr-2 h-5 w-5" />
                    Register a Student
                </Link>
            </Button>
        </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <User className="h-8 w-8" />
            Manage Student Profile
            </h1>
            <p className="text-muted-foreground">
            Select and update student profile information.
            </p>
        </div>
         <Select value={selectedStudentId} onValueChange={handleStudentSelect}>
            <SelectTrigger className="w-full sm:w-[280px]">
                <SelectValue placeholder="Select a student..." />
            </SelectTrigger>
            <SelectContent>
                {students.map(student => (
                    <SelectItem key={student.id} value={student.id}>
                        {student.fullName}
                    </SelectItem>
                ))}
            </SelectContent>
         </Select>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">

        <Card>
          <CardContent className="pt-6 flex flex-col items-center gap-4">
             <div className="relative">
                <Avatar className="h-32 w-32">
                    <AvatarImage src={profileData.avatar || "https://placehold.co/128x128.png"} alt="Student Avatar" data-ai-hint="person boy" />
                    <AvatarFallback>{profileData.fullName?.charAt(0) || 'S'}</AvatarFallback>
                </Avatar>
                <Label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-2 cursor-pointer hover:bg-primary/90">
                    <Camera className="h-5 w-5" />
                </Label>
                <Input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </div>
            <div className="text-center">
                <h2 className="text-2xl font-bold">{profileData.fullName}</h2>
                <p className="text-muted-foreground">{profileData.email}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="text-primary" />
              Student Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">नाम (Full Name)</Label>
              <Input id="fullName" placeholder="Enter full name" value={profileData.fullName || ''} onChange={handleInputChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dob">जन्मतिथि (Date of Birth)</Label>
              <Input id="dob" type="date" value={profileData.dob || ''} onChange={handleInputChange} />
              <p className="text-xs text-muted-foreground">
                Training level will be decided based on age.
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="gender">लिंग (Gender)</Label>
              <Select value={profileData.gender || ''} onValueChange={(value) => handleSelectChange('gender', value)}>
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="class">कक्षा (Class)</Label>
                    <Input id="class" placeholder="e.g. 4th" value={profileData.class || ''} onChange={handleInputChange} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="rollNo">रोल नंबर (Roll no.)</Label>
                    <Input id="rollNo" placeholder="e.g. 21" value={profileData.rollNo || ''} onChange={handleInputChange} />
                </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="schoolId">School ID / Registration no.</Label>
              <Input id="schoolId" placeholder="Enter school registration number" value={profileData.schoolId || ''} onChange={handleInputChange} />
            </div>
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
            <div className="grid gap-2">
              <Label htmlFor="guardianName">Parent / Guardian का नाम</Label>
              <Input id="guardianName" placeholder="Enter parent/guardian name" value={profileData.guardianName || ''} onChange={handleInputChange} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="mobile">Mobile Number</Label>
              <Input id="mobile" type="tel" placeholder="Enter mobile number" value={profileData.mobile || ''} onChange={handleInputChange} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="Enter email address" value={profileData.email || ''} onChange={handleInputChange} />
              <p className="text-xs text-muted-foreground">
                Used for OTP login, communication, and consent.
              </p>
            </div>
             <div className="grid gap-2">
              <Label htmlFor="address">घर का पता (Home Address)</Label>
              <Textarea id="address" placeholder="Enter home address (optional, for emergencies)" value={profileData.address || ''} onChange={handleInputChange} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="emergencyContact">Emergency Contact</Label>
              <Input id="emergencyContact" type="tel" placeholder="Enter another emergency number" value={profileData.emergencyContact || ''} onChange={handleInputChange} />
            </div>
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
                <div className="grid gap-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input id="height" type="number" placeholder="e.g. 140" value={profileData.height || ''} onChange={handleInputChange} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input id="weight" type="number" placeholder="e.g. 35" value={profileData.weight || ''} onChange={handleInputChange} />
                </div>
            </div>
             <div className="grid gap-2">
              <Label htmlFor="medicalNotes">Medical notes / Allergies / Special Conditions</Label>
              <Textarea id="medicalNotes" placeholder="e.g. Asthma, heart issue, injury history" value={profileData.medicalNotes || ''} onChange={handleInputChange} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="sportsPreference">Sports Preference / Skills</Label>
              <Input id="sportsPreference" placeholder="Which sport does the child want to learn?" value={profileData.sportsPreference || ''} onChange={handleInputChange} />
            </div>
             <div className="grid gap-2">
              <Label>Injury Reports</Label>
              <Textarea placeholder="No injuries reported." readOnly className="bg-secondary" value={profileData.injuryReports || ''}/>
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="attendance">Attendance (%)</Label>
                    <Input id="attendance" type="number" placeholder="e.g. 95" value={profileData.attendance || ''} onChange={handleInputChange} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="performance">Performance</Label>
                     <Select value={profileData.performance || ''} onValueChange={(value) => handleSelectChange('performance', value)}>
                        <SelectTrigger id="performance">
                        <SelectValue placeholder="Select performance" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="excellent">Excellent</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="average">Average</SelectItem>
                        <SelectItem value="needs-improvement">Needs Improvement</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="flex flex-col sm:flex-row gap-4">
            <Button type="submit" size="lg" className="w-full sm:w-auto flex-grow">
                <Save className="mr-2 h-5 w-5" />
                Save Changes
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" variant="destructive" size="lg" className="w-full sm:w-auto">
                    <Trash2 className="mr-2 h-5 w-5" />
                    Delete Student
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the student's
                    profile and remove all their data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>Continue</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </div>
      </form>
    </div>
  );
}

    
    