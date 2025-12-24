
"use client";

import React, { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Heart,
  Zap,
  Star,
  Shield,
  Dumbbell,
  Wind,
  PersonStanding,
  Weight,
  Flame,
  Calculator,
  ChevronDown,
} from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import RadarChart from "recharts/lib/chart/RadarChart";
import PolarGrid from "recharts/lib/polar/PolarGrid";
import PolarAngleAxis from "recharts/lib/polar/PolarAngleAxis";
import PolarRadiusAxis from "recharts/lib/polar/PolarRadiusAxis";
import Radar from "recharts/lib/polar/Radar";
import ResponsiveContainer from "recharts/lib/component/ResponsiveContainer";
import { JUNIOR_NORMS, SENIOR_NORMS, calculateScore, TestName } from "@/lib/fitness-norms";

const mockStudents = [
  { id: "1", name: "Shiva", age: 13, gender: "male" },
  { id: "2", name: "Priya", age: 8, gender: "female" },
  { id: "3", name: "Rohan", age: 16, gender: "male" },
];

const JuniorSchema = z.object({
  bmi: z.number().positive("BMI must be a positive number."),
  plateTapping: z
    .number()
    .positive("Plate Tapping time must be a positive number."),
  flamingoBalance: z
    .number()
    .int()
    .min(0, "Flamingo Balance falls must be 0 or more."),
});

const SeniorSchema = z.object({
  bmi: z.number().positive("BMI must be a positive number."),
  dash50m: z.number().positive("50m Dash time must be a positive number."),
  run600m: z.number().positive("600m Run time must be a positive number."),
  sitAndReach: z.number().positive("Sit & Reach distance must be positive."),
  pushUps: z.number().int().min(0, "Push-up count must be 0 or more."),
  curlUps: z.number().int().min(0, "Curl-up count must be 0 or more."),
});

type JuniorFormData = z.infer<typeof JuniorSchema>;
type SeniorFormData = z.infer<typeof SeniorSchema>;

type FitnessReport = {
  overallScore: number;
  categoryScores: {
    name: string;
    score: number;
    fullMark: number;
  }[];
};

export default function FitnessScorePage() {
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [report, setReport] = useState<FitnessReport | null>(null);

  const selectedStudent = useMemo(
    () => mockStudents.find((s) => s.id === selectedStudentId),
    [selectedStudentId]
  );
  
  const isJunior = selectedStudent && selectedStudent.age <= 8;

  const juniorForm = useForm<JuniorFormData>({
    resolver: zodResolver(JuniorSchema),
  });

  const seniorForm = useForm<SeniorFormData>({
    resolver: zodResolver(SeniorSchema),
  });

  const onJuniorSubmit = (data: JuniorFormData) => {
    if (!selectedStudent) return;
    const { age, gender } = selectedStudent;

    const bmiScore = calculateScore("bmi", age, gender, data.bmi, JUNIOR_NORMS);
    const plateTappingScore = calculateScore("plateTapping", age, gender, data.plateTapping, JUNIOR_NORMS);
    const flamingoBalanceScore = calculateScore("flamingoBalance", age, gender, data.flamingoBalance, JUNIOR_NORMS);

    const categoryScores = [
        { name: "BMI", score: bmiScore, fullMark: 100 },
        { name: "Coordination", score: plateTappingScore, fullMark: 100 },
        { name: "Balance", score: flamingoBalanceScore, fullMark: 100 },
    ];
    
    const overallScore = Math.round(categoryScores.reduce((acc, s) => acc + s.score, 0) / categoryScores.length);
    
    setReport({ overallScore, categoryScores });
  };

  const onSeniorSubmit = (data: SeniorFormData) => {
    if (!selectedStudent) return;
    const { age, gender } = selectedStudent;
    
    const bmiScore = calculateScore("bmi", age, gender, data.bmi, SENIOR_NORMS);
    const dashScore = calculateScore("50mDash", age, gender, data.dash50m, SENIOR_NORMS);
    const runScore = calculateScore("600mRun", age, gender, data.run600m, SENIOR_NORMS);
    const sitAndReachScore = calculateScore("sitAndReach", age, gender, data.sitAndReach, SENIOR_NORMS);
    const pushUpsScore = calculateScore("pushUps", age, gender, data.pushUps, SENIOR_NORMS);
    const curlUpsScore = calculateScore("curlUps", age, gender, data.curlUps, SENIOR_NORMS);
    
    const categoryScores = [
        { name: "BMI", score: bmiScore, fullMark: 100 },
        { name: "Speed", score: dashScore, fullMark: 100 },
        { name: "Cardio", score: runScore, fullMark: 100 },
        { name: "Flexibility", score: sitAndReachScore, fullMark: 100 },
        { name: "Strength", score: pushUpsScore, fullMark: 100 },
        { name: "Core", score: curlUpsScore, fullMark: 100 },
    ];
    const overallScore = Math.round(categoryScores.reduce((acc, s) => acc + s.score, 0) / categoryScores.length);

    setReport({ overallScore, categoryScores });
  };

  const handleStudentChange = (studentId: string) => {
    setSelectedStudentId(studentId);
    setReport(null);
    juniorForm.reset();
    seniorForm.reset();
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Star className="h-8 w-8 text-primary" />
          Fitness Score Assessment
        </h1>
        <p className="text-muted-foreground">
          Measure student fitness using the Khelo India protocol.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select Student</CardTitle>
          <CardDescription>
            Choose a student to begin the assessment. The correct test battery
            will be shown based on their age.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select onValueChange={handleStudentChange}>
            <SelectTrigger className="w-full md:w-1/2">
              <SelectValue placeholder="Select a student..." />
            </SelectTrigger>
            <SelectContent>
              {mockStudents.map((student) => (
                <SelectItem key={student.id} value={student.id}>
                  {student.name} (Age: {student.age}, Class: {student.age - 5})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedStudent && (
        <Tabs defaultValue={isJunior ? "junior" : "senior"} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="junior" disabled={!isJunior}>
              Junior (Ages 5-8)
            </TabsTrigger>
            <TabsTrigger value="senior" disabled={isJunior}>
              Senior (Ages 9-18)
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="junior">
             <Form {...juniorForm}>
                <form onSubmit={juniorForm.handleSubmit(onJuniorSubmit)} className="space-y-8 mt-6">
                    <Card>
                        <CardHeader><CardTitle>Junior Test Battery</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <FormField control={juniorForm.control} name="bmi" render={({ field }) => (
                                <FormItem><FormLabel>Body Composition (BMI)</FormLabel><FormControl><Input type="number" step="0.1" placeholder="Enter BMI value" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={juniorForm.control} name="plateTapping" render={({ field }) => (
                                <FormItem><FormLabel>Plate Tapping Test (seconds)</FormLabel><FormControl><Input type="number" step="0.1" placeholder="Enter time in seconds" {...field} onChange={e => field.onChange(e.target.valueAsNumber)}/></FormControl><FormMessage /></FormItem>
                            )} />
                             <FormField control={juniorForm.control} name="flamingoBalance" render={({ field }) => (
                                <FormItem><FormLabel>Flamingo Balance Test (number of falls)</FormLabel><FormControl><Input type="number" placeholder="Enter number of falls" {...field} onChange={e => field.onChange(e.target.valueAsNumber)}/></FormControl><FormMessage /></FormItem>
                            )} />
                        </CardContent>
                    </Card>
                    <Button type="submit" size="lg" className="w-full">
                        <Calculator className="mr-2" /> Calculate Junior Score
                    </Button>
                </form>
             </Form>
          </TabsContent>

          <TabsContent value="senior">
             <Form {...seniorForm}>
                <form onSubmit={seniorForm.handleSubmit(onSeniorSubmit)} className="space-y-8 mt-6">
                    <Card>
                        <CardHeader><CardTitle>Senior Test Battery</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <FormField control={seniorForm.control} name="bmi" render={({ field }) => (
                                <FormItem><FormLabel>Body Composition (BMI)</FormLabel><FormControl><Input type="number" step="0.1" placeholder="Enter BMI value" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={seniorForm.control} name="dash50m" render={({ field }) => (
                                <FormItem><FormLabel>50m Dash (seconds)</FormLabel><FormControl><Input type="number" step="0.1" placeholder="Enter time in seconds" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>
                            )} />
                             <FormField control={seniorForm.control} name="run600m" render={({ field }) => (
                                <FormItem><FormLabel>600m Run/Walk (seconds)</FormLabel><FormControl><Input type="number" placeholder="Enter time in seconds" {...field} onChange={e => field.onChange(e.target.valueAsNumber)}/></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={seniorForm.control} name="sitAndReach" render={({ field }) => (
                                <FormItem><FormLabel>Sit & Reach (cm)</FormLabel><FormControl><Input type="number" placeholder="Enter distance in cm" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={seniorForm.control} name="pushUps" render={({ field }) => (
                                <FormItem><FormLabel>Push-Ups / Modified Push-Ups (reps)</FormLabel><FormControl><Input type="number" placeholder="Enter number of repetitions" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={seniorForm.control} name="curlUps" render={({ field }) => (
                                <FormItem><FormLabel>Partial Curl-Ups (reps)</FormLabel><FormControl><Input type="number" placeholder="Enter number of repetitions" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem>
                            )} />
                        </CardContent>
                    </Card>
                    <Button type="submit" size="lg" className="w-full">
                        <Calculator className="mr-2" /> Calculate Senior Score
                    </Button>
                </form>
             </Form>
          </TabsContent>
        </Tabs>
      )}
      
      {report && selectedStudent && (
        <Card>
            <CardHeader>
                <CardTitle>Fitness Report Card for {selectedStudent.name}</CardTitle>
                <CardDescription>Overall Score and component breakdown.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-8">
                 <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <p className="text-sm text-muted-foreground">Comprehensive Fitness Score</p>
                    <p className="text-8xl font-extrabold text-primary">{report.overallScore}</p>
                    <p className="text-xl text-muted-foreground">/ 100</p>
                </div>
                 <div className="w-full md:w-1/2 h-80">
                     <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={report.categoryScores}>
                            <PolarGrid />
                            <PolarAngleAxis dataKey="name" />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} />
                            <Radar name="Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
      )}

    </div>
  );
}
