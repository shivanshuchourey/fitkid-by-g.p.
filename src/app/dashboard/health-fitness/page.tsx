
"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Dumbbell, Zap, StretchVertical, Wind, Weight, Download } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useCollection, useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import type { Student } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, PolarGrid, PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";
import Link from "next/link";

const chartData = [
  { month: "January", score: 65 },
  { month: "February", score: 68 },
  { month: "March", score: 72 },
  { month: "April", score: 75 },
  { month: "May", score: 78 },
  { month: "June", score: 82 },
]

const chartConfig = {
  score: {
    label: "CFS",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const fitnessComponents = [
    { key: 'cardioEndurance', label: 'Cardio Endurance', Icon: Heart, color: 'hsl(var(--chart-1))', description: "via 20m PACER Test" },
    { key: 'muscularStrength', label: 'Muscular Strength', Icon: Dumbbell, color: 'hsl(var(--chart-2))', description: "via Push-ups & Long Jump" },
    { key: 'muscleEndurance', label: 'Muscle Endurance', Icon: Zap, color: 'hsl(var(--chart-3))', description: "via Sit-ups & Wall Sits" },
    { key: 'flexibility', label: 'Flexibility', Icon: StretchVertical, color: 'hsl(var(--chart-4))', description: "via Sit-and-Reach Test" },
    { key: 'agilityBalance', label: 'Agility & Balance', Icon: Wind, color: 'hsl(var(--chart-5))', description: "via 4x10m Shuttle Run" },
    { key: 'bodyComposition', label: 'Body Composition', Icon: Weight, color: 'hsl(var(--primary))', description: "via BMI Percentile" },
] as const;


export default function HealthFitnessPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const studentQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'students'), where('parentId', '==', user.uid), limit(1)) : null,
    [user, firestore]
  );
  const { data: students, isLoading: isLoadingStudent } = useCollection<Student>(studentQuery);
  const student = students?.[0];

  if (isLoadingStudent) {
    return (
      <div className="flex flex-col gap-8">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
        <div className="flex flex-col gap-6">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-96 w-full" />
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

  const radialChartData = fitnessComponents.map(comp => ({
      name: comp.label,
      value: student[comp.key] ?? 0,
      fill: comp.color,
  }));
  const cfs = student.comprehensiveFitnessScore ?? 0;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Heart className="h-8 w-8 text-primary" />
          Fitness &amp; Health Report
        </h1>
        <p className="text-muted-foreground">
          Detailed analysis of {student.fullName}'s physical performance.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Comprehensive Fitness Score (CFS)</CardTitle>
          <CardDescription>
            An overview of {student.fullName}'s current fitness level compared to WHO norms.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-4 text-center">
          <ChartContainer config={{}} className="mx-auto aspect-square h-[250px]">
            <RadialBarChart 
                data={[{ name: 'CFS', value: cfs, fill: 'hsl(var(--primary))' }]} 
                startAngle={90} 
                endAngle={-270}
                innerRadius="80%"
                outerRadius="100%"
                barSize={20}
            >
              <PolarGrid gridType="circle" radialLines={false} stroke="none" className="first:fill-muted last:fill-background" />
              <RadialBar background dataKey="value" cornerRadius={10} />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
            </RadialBarChart>
          </ChartContainer>
           <div className="absolute inset-0 flex flex-col items-center justify-center mt-8">
                <span className="text-5xl font-bold text-primary">
                    {cfs}
                </span>
                <span className="text-sm text-muted-foreground">/ 100</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">This score indicates {student.fullName} is in the <span className="font-semibold text-primary">85th percentile</span> for their age and gender group, which is an excellent result.</p>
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
          <CardTitle>Longitudinal CFS Progress</CardTitle>
          <CardDescription>Comprehensive Fitness Score over the last 6 months.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[200px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis domain={[60, 90]} tickLine={false} tickMargin={10} axisLine={false} />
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
          {fitnessComponents.map((comp) => (
            <div key={comp.key}>
                <CardTitle className="text-lg flex items-center gap-2 mb-2">
                    <comp.Icon className="h-5 w-5" style={{ color: comp.color }}/>
                    {comp.label}
                </CardTitle>
                <div className="flex items-center justify-between mb-1">
                    <p className="text-sm text-muted-foreground">{comp.description}</p>
                    <p className="font-bold text-lg" style={{ color: comp.color }}>
                        {student[comp.key] ?? 0}
                        <span className="text-xs text-muted-foreground">/100</span>
                    </p>
                </div>
                <Progress value={student[comp.key] ?? 0} className={`h-2 [&>div]:bg-[${comp.color}]`} style={{ '--primary': comp.color } as React.CSSProperties} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
