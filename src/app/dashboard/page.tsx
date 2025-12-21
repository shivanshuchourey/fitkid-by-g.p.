
"use client";

import Link from "next/link";
import React from "react";
import {
  Heart,
  Zap,
  Star,
  Dumbbell,
  StretchVertical,
  Wind,
  PersonStanding,
  Weight,
  Flame,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCollection, useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import type { Student } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

const quests = [
  { title: "The 2-Minute Balance Challenge", points: 50, icon: PersonStanding },
  { title: "Weekly Warrior Streak", points: 150, icon: Star },
  { title: "Push-up Power Play", points: 75, icon: Dumbbell },
];

const fitnessComponents = [
    { key: 'cardioEndurance', label: 'Cardio', Icon: Heart, color: 'bg-red-500', weight: 30 },
    { key: 'muscularStrength', label: 'Strength', Icon: Dumbbell, color: 'bg-blue-500', weight: 20 },
    { key: 'muscleEndurance', label: 'Endurance', Icon: Zap, color: 'bg-yellow-500', weight: 15 },
    { key: 'flexibility', label: 'Flexibility', Icon: StretchVertical, color: 'bg-green-500', weight: 15 },
    { key: 'agilityBalance', label: 'Agility', Icon: Wind, color: 'bg-purple-500', weight: 10 },
    { key: 'bodyComposition', label: 'Body Comp', Icon: Weight, color: 'bg-orange-500', weight: 10 },
] as const;

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const studentQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'students'), where('parentId', '==', user.uid), limit(1)) : null,
    [user, firestore]
  );
  const { data: students, isLoading: isLoadingStudent } = useCollection<Student>(studentQuery);
  const student = students?.[0];

  const calculateLevel = (score: number) => {
    const level = Math.floor(score / 10) + 1;
    const progress = (score % 10) * 10;
    return { level, progress };
  };

  const cfs = student?.comprehensiveFitnessScore ?? 0;
  const { level, progress } = calculateLevel(cfs);

  if (isLoadingStudent) {
    return (
      <div className="flex flex-col gap-8">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
        <div className="flex flex-col gap-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (!student) {
    return (
       <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <h2 className="text-2xl font-bold">No Student Profile Found</h2>
            <p className="text-muted-foreground mt-2">Please register a student to view the dashboard.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/registration">Register Student</Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          The Hero's Journey
        </h1>
        <p className="text-muted-foreground">
          Welcome back, {student.fullName}! Let's continue your adventure.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <Card className="bg-gradient-to-br from-primary/80 to-primary text-primary-foreground shadow-xl">
          <CardHeader>
            <CardTitle>Your Hero Profile</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="flex flex-col items-center">
              <Avatar className="w-24 h-24 border-4 border-white/50 shadow-lg">
                <AvatarImage src={student.avatar} alt={student.fullName} />
                <AvatarFallback>{student.fullName.charAt(0)}</AvatarFallback>
              </Avatar>
              <p className="mt-2 font-bold text-lg">{student.fullName}</p>
              <Badge variant="secondary" className="mt-1 bg-white/20">Level {level} Adventurer</Badge>
            </div>
            
            <div className="flex-1 w-full">
              <p className="font-semibold text-center mb-2">Comprehensive Fitness Score (CFS)</p>
              <div className="relative h-32 w-32 mx-auto">
                <svg className="h-full w-full" viewBox="0 0 36 36">
                  <path
                    className="text-white/20 stroke-current"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" strokeWidth="4" />
                  <path
                    className="text-white stroke-current"
                    strokeDasharray={`${cfs}, 100`}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" strokeLinecap="round" strokeWidth="4" transform="rotate(-90 18 18)" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold">{cfs}</span>
                  <span className="text-xs">/ 100</span>
                </div>
              </div>
              <div className="mt-4">
                  <p className="text-xs text-center mb-1">Level {level} Progress</p>
                  <Progress value={progress} className="h-3 bg-white/30 [&>div]:bg-white"/>
              </div>
            </div>
          </CardContent>
        </Card>

         <Card>
            <CardHeader>
                <CardTitle>Fitness Profile Breakdown</CardTitle>
                <CardDescription>Your scores in each core fitness area.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {fitnessComponents.map(comp => (
                    <div key={comp.key}>
                        <div className="flex justify-between items-center mb-1">
                            <p className="text-sm font-medium flex items-center gap-2"><comp.Icon className="h-4 w-4" /> {comp.label}</p>
                            <p className="text-sm font-semibold">{student[comp.key] ?? 0} <span className="text-xs text-muted-foreground">/ 100</span></p>
                        </div>
                        <Progress value={student[comp.key] ?? 0} className={`h-2 [&>div]:${comp.color}`} />
                    </div>
                ))}
                 <div className="text-center pt-4">
                     <Button asChild>
                        <Link href="/dashboard/health-fitness">
                            View Detailed Report
                        </Link>
                     </Button>
                </div>
            </CardContent>
         </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Star className="text-yellow-400" /> Daily Quests</CardTitle>
            <CardDescription>Complete challenges to earn points and level up!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {quests.map((quest) => (
              <div key={quest.title} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <quest.icon className="h-6 w-6 text-primary" />
                  <p className="font-semibold">{quest.title}</p>
                </div>
                <Button size="sm" variant="outline" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Start (+{quest.points} pts)
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Flame /> Activity Zone</CardTitle>
                <CardDescription>Your daily activity and virtual pet status.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4 text-center">
                 <div className="text-4xl">🐾</div>
                 <p className="font-bold">Your pet is energetic!</p>
                 <p className="text-muted-foreground text-sm">You've completed 45 of your 60 minutes of daily activity. Keep it up to earn more pet food!</p>
                 <Progress value={(45/60)*100} className="w-full" />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
