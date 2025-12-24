
"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HeartPulse, Flame, Zap, GlassWater, Utensils, BedDouble, Plus, Download } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import Link from 'next/link';

const exercises = [
  { name: "Jumping Jacks", duration: "1 min", points: 10, icon: "🤸" },
  { name: "Push-ups", duration: "10 reps", points: 20, icon: "💪" },
  { name: "High Knees", duration: "1 min", points: 15, icon: "🏃" },
  { name: "Squats", duration: "15 reps", points: 20, icon: "🦵" },
  { name: "Plank", duration: "30 secs", points: 25, icon: "🧘" },
];

type Meal = {
  name: string;
  calories: number;
};

type DailyMeals = {
  breakfast: Meal[];
  lunch: Meal[];
  dinner: Meal[];
  snacks: Meal[];
};

export default function HealthFitnessPage() {
  const [fitnessScore, setFitnessScore] = useState(780);
  const [caloriesBurned, setCaloriesBurned] = useState(320);
  const [waterIntake, setWaterIntake] = useState(3); // glasses
  const [sleepDuration, setSleepDuration] = useState(8); // hours
  const [meals, setMeals] = useState<DailyMeals>({ breakfast: [{ name: "Oatmeal", calories: 150 }], lunch: [], dinner: [], snacks: []});
  const [mealName, setMealName] = useState("");
  const [mealCalories, setMealCalories] = useState("");
  const [mealType, setMealType] = useState<keyof DailyMeals>("lunch");

  const { toast } = useToast();

  const handleLogExercise = (points: number) => {
    setFitnessScore((prevScore) => prevScore + points);
    setCaloriesBurned((prevCalories) => prevCalories + (points * 2.5));
    toast({
      title: "Exercise Logged!",
      description: `You've earned ${points} fitness points. Keep it up!`,
    });
  };

  const totalCaloriesConsumed = Object.values(meals)
    .flat()
    .reduce((total, meal) => total + meal.calories, 0);

  const handleAddMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName || !mealCalories) {
        toast({ variant: "destructive", title: "Missing fields", description: "Please enter both food name and calories."});
        return;
    }
    const newMeal = { name: mealName, calories: parseInt(mealCalories) };
    setMeals(prevMeals => ({
        ...prevMeals,
        [mealType]: [...prevMeals[mealType], newMeal]
    }));
    setMealName("");
    setMealCalories("");
    toast({ title: "Meal Logged!", description: `${newMeal.name} has been added to ${mealType}.`});
  }
  
  const student = { fullName: "Alex" }; // Mock student
  const isLoadingStudent = false;

  const fitnessProgress = (fitnessScore / 1000) * 100;

  if (isLoadingStudent) {
    return (
      <div className="flex flex-col gap-8">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
        <div className="grid md:grid-cols-2 gap-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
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
          <HeartPulse className="h-8 w-8 text-primary" />
          Fitness & Health Dashboard
        </h1>
        <p className="text-muted-foreground">
          Detailed analysis of {student.fullName}'s physical performance and daily habits.
        </p>
      </div>

       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Fitness Score</CardTitle>
                <CardDescription>
                  Overall score based on daily activities (0-1000 pts).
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
                    <span className="text-xs text-muted-foreground">Points</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <span>{caloriesBurned} Calories Burned Today</span>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Daily Exercises</CardTitle>
                <CardDescription>
                  Complete these daily challenges to earn points.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {exercises.slice(0,3).map((exercise) => (
                  <div
                    key={exercise.name}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">{exercise.icon}</span>
                      <div>
                        <p className="font-semibold">{exercise.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {exercise.duration}
                        </p>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleLogExercise(exercise.points)}
                      size="sm"
                      variant="outline"
                      className="bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      <Zap className="mr-2 h-4 w-4" />
                      Log It!
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
       </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Utensils /> Nutrition Tracker</CardTitle>
                <CardDescription>Log daily meals to monitor calorie intake.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
                <form onSubmit={handleAddMeal} className="space-y-4">
                    <div>
                      <Label htmlFor="mealType">Meal Type</Label>
                      <select id="mealType" value={mealType} onChange={(e) => setMealType(e.target.value as keyof DailyMeals)} className="w-full mt-1 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                          <option value="breakfast">Breakfast</option>
                          <option value="lunch">Lunch</option>
                          <option value="dinner">Dinner</option>
                          <option value="snacks">Snacks</option>
                      </select>
                    </div>
                     <div>
                        <Label htmlFor="mealName">Food Name</Label>
                        <Input id="mealName" placeholder="e.g., Apple" value={mealName} onChange={(e) => setMealName(e.target.value)} />
                     </div>
                     <div>
                        <Label htmlFor="mealCalories">Calories</Label>
                        <Input id="mealCalories" type="number" placeholder="e.g., 95" value={mealCalories} onChange={(e) => setMealCalories(e.target.value)} />
                     </div>
                     <Button type="submit" className="w-full">
                        <Plus className="mr-2 h-4 w-4" /> Log Meal
                     </Button>
                </form>
                 <div className="space-y-4 rounded-lg bg-secondary/50 p-4">
                    <h4 className="font-semibold text-center">Today's Calorie Log</h4>
                    <div className="text-center">
                        <p className="text-3xl font-bold text-primary">{totalCaloriesConsumed}</p>
                        <p className="text-sm text-muted-foreground">Total Calories Consumed</p>
                    </div>
                    <div className="space-y-2 text-xs">
                        <p className="font-medium">Breakfast:</p>
                        <p className="text-muted-foreground">{meals.breakfast.map(m => `${m.name} (${m.calories} kcal)`).join(', ') || 'Nothing logged.'}</p>
                         <p className="font-medium">Lunch:</p>
                        <p className="text-muted-foreground">{meals.lunch.map(m => `${m.name} (${m.calories} kcal)`).join(', ') || 'Nothing logged.'}</p>
                         <p className="font-medium">Dinner:</p>
                        <p className="text-muted-foreground">{meals.dinner.map(m => `${m.name} (${m.calories} kcal)`).join(', ') || 'Nothing logged.'}</p>
                         <p className="font-medium">Snacks:</p>
                        <p className="text-muted-foreground">{meals.snacks.map(m => `${m.name} (${m.calories} kcal)`).join(', ') || 'Nothing logged.'}</p>
                    </div>
                </div>
            </CardContent>
           </Card>

           <div className="flex flex-col gap-6">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><GlassWater /> Hydration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-center">
                     <div className="flex justify-center gap-1.5 sm:gap-2">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <GlassWater key={i} className={`h-8 w-8 sm:h-10 sm:w-10 transition-colors ${i < waterIntake ? 'text-blue-500 fill-blue-200' : 'text-gray-300'}`} />
                        ))}
                    </div>
                    <p className="text-md font-bold">{waterIntake} / 8 glasses</p>
                     <Button onClick={() => setWaterIntake(prev => Math.min(prev + 1, 8))} size="sm">
                        <Plus className="mr-2 h-4 w-4" /> Log a Glass
                    </Button>
                </CardContent>
             </Card>
              <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BedDouble /> Sleep</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="text-center">
                        <p className="text-3xl font-bold">{sleepDuration}<span className="text-lg text-muted-foreground">hrs</span></p>
                        <p className="text-muted-foreground text-sm">Last Night's Sleep</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Input type="number" placeholder="Hours" onChange={(e) => setSleepDuration(Number(e.target.value) || 0)} className="h-9"/>
                        <Button size="sm">Log Sleep</Button>
                    </div>
                </CardContent>
              </Card>
            </div>
        </div>
      
       <Card>
        <CardHeader>
          <CardTitle>Weekly Fitness Progress</CardTitle>
          <CardDescription>See how your fitness score has improved over the last week.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="space-y-2">
            <div className="flex justify-between items-baseline">
              <p className="text-sm text-muted-foreground">Mon</p>
              <p className="font-semibold">720</p>
            </div>
            <Progress value={72} />
           </div>
           <div className="space-y-2">
            <div className="flex justify-between items-baseline">
              <p className="text-sm text-muted-foreground">Tue</p>
              <p className="font-semibold">745</p>
            </div>
            <Progress value={74.5} />
           </div>
           <div className="space-y-2">
            <div className="flex justify-between items-baseline">
              <p className="text-sm text-muted-foreground">Wed</p>
              <p className="font-semibold">760</p>
            </div>
            <Progress value={76} />
           </div>
           <div className="space-y-2">
            <div className="flex justify-between items-baseline">
              <p className="text-sm text-muted-foreground">Today</p>
              <p className="font-semibold">{fitnessScore}</p>
            </div>
            <Progress value={fitnessProgress} />
           </div>
           <Button className="w-full mt-4">
                <Download className="mr-2 h-4 w-4" />
                Download Full PDF Report
            </Button>
        </CardContent>
       </Card>

    </div>
  );
}
