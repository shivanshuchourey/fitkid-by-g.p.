
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Dumbbell, Activity, Star, Download, Flame } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from "recharts";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import type { Student } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import Link from 'next/link';


const chartData = [
  { month: "January", score: 650 },
  { month: "February", score: 680 },
  { month: "March", score: 720 },
  { month: "April", score: 750 },
  { month: "May", score: 780 },
  { month: "June", score: 820 },
]

const chartConfig = {
  score: {
    label: "Fitness Score",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const fitnessComponents = [
  { name: "Cardio", value: 85, icon: Heart, color: "bg-red-500" },
  { name: "Strength", value: 78, icon: Dumbbell, color: "bg-blue-500" },
  { name: "Activity", value: 92, icon: Activity, color: "bg-green-500" },
];

export default function HealthFitnessPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const studentQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'students'), where('parentId', '==', user.uid), limit(1)) : null,
    [user, firestore]
  );
  const { data: students, isLoading: isLoadingStudent } = useCollection<Student>(studentQuery);
  const student = students?.[0];

  const fitnessScore = student?.fitnessScore ?? 0;
  const caloriesBurned = student?.caloriesBurned ?? 0;
  const fitnessProgress = (fitnessScore / 1000) * 100;

  if (isLoadingStudent) {
    return (
      <div className="flex flex-col gap-8">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
        <div className="flex flex-col gap-6">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-80 w-full" />
        </div>
      </div>
    );
  }

  if (!student) {
    return (
       <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <h2 className="text-2xl font-bold">No Student Profile Found</h2>
            <p className="text-muted-foreground mt-2">Please register a student to view the fitness dashboard.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/registration">Register Student</Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Heart className="h-8 w-8 text-primary" />
          Fitness & Health
        </h1>
        <p className="text-muted-foreground">
          Detailed analysis of {student.fullName}'s physical performance.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overall Fitness Score</CardTitle>
          <CardDescription>
            An overview of {student.fullName}'s current fitness level.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="relative h-32 w-32">
            <svg className="h-full w-full" viewBox="0 0 36 36">
              <path
                className="text-gray-200 stroke-current"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                strokeWidth="3"
              />
              <path
                className="text-primary stroke-current"
                strokeDasharray={`${fitnessProgress}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                strokeLinecap="round"
                strokeWidth="3"
                transform="rotate(-90 18 18)"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-primary">
                {fitnessScore}
              </span>
              <span className="text-xs text-muted-foreground">/ 1000</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">This score is an excellent result and shows great progress over the last month.</p>
        </CardContent>
        <CardContent>
            <Button className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download PDF Report
            </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Longitudinal Fitness Progress</CardTitle>
          <CardDescription>Fitness score over the last 6 months.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[200px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="score" fill="var(--color-score)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Fitness Component Analysis</CardTitle>
          <CardDescription>
            Detailed scores for each area of physical fitness.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {fitnessComponents.map((component) => (
            <div key={component.name}>
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold flex items-center gap-2">
                  <component.icon className={`h-5 w-5 ${component.color.replace('bg-', 'text-')}`} />
                  {component.name}
                </p>
                <p className="font-bold">{component.value}/100</p>
              </div>
              <Progress value={component.value} className={`h-2 [&>div]:${component.color}`} />
            </div>
          ))}
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
          <CardTitle>Daily Activity</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-around items-center text-center">
            <div>
                <Flame className="h-8 w-8 text-orange-500 mx-auto mb-2"/>
                <p className="text-2xl font-bold">{caloriesBurned}</p>
                <p className="text-sm text-muted-foreground">Calories Burned</p>
            </div>
            <div>
                <Star className="h-8 w-8 text-yellow-400 mx-auto mb-2"/>
                <p className="text-2xl font-bold">120</p>
                <p className="text-sm text-muted-foreground">Points Earned</p>
            </div>
        </CardContent>
       </Card>

    </div>
  );
}
