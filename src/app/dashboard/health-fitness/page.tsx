
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HeartPulse, Flame, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

const exercises = [
  { name: "Jumping Jacks", duration: "1 min", points: 10, icon: "🤸" },
  { name: "Push-ups", duration: "10 reps", points: 20, icon: "💪" },
  { name: "High Knees", duration: "1 min", points: 15, icon: "🏃" },
  { name: "Squats", duration: "15 reps", points: 20, icon: "🦵" },
  { name: "Plank", duration: "30 secs", points: 25, icon: "🧘" },
];

export default function HealthFitnessPage() {
  const [fitnessScore, setFitnessScore] = useState(150);
  const [caloriesBurned, setCaloriesBurned] = useState(75);
  const { toast } = useToast();

  const handleLogExercise = (points: number) => {
    setFitnessScore((prevScore) => prevScore + points);
    setCaloriesBurned((prevCalories) => prevCalories + (points * 2.5));
    toast({
      title: "Exercise Logged!",
      description: `You've earned ${points} fitness points. Keep it up!`,
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-primary" />
          Health & Fitness Zone
        </h1>
        <p className="text-muted-foreground">
          Stay active, get stronger, and track your fitness goals.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Your Fitness Score</CardTitle>
            <CardDescription>
              Complete exercises to boost your score!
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
                  strokeDasharray={`${(fitnessScore / 1000) * 100}, 100`}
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
              <Flame className="h-5 w-5 text-accent" />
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
            {exercises.map((exercise) => (
              <div
                key={exercise.name}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{exercise.icon}</span>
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
                  Log It! (+{exercise.points} pts)
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Weekly Progress</CardTitle>
          <CardDescription>See how your fitness score has improved over the last week.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="space-y-2">
            <div className="flex justify-between items-baseline">
              <p className="text-sm text-muted-foreground">Mon</p>
              <p className="font-semibold">120</p>
            </div>
            <Progress value={60} />
           </div>
           <div className="space-y-2 mt-4">
            <div className="flex justify-between items-baseline">
              <p className="text-sm text-muted-foreground">Tue</p>
              <p className="font-semibold">145</p>
            </div>
            <Progress value={72} />
           </div>
           <div className="space-y-2 mt-4">
            <div className="flex justify-between items-baseline">
              <p className="text-sm text-muted-foreground">Wed</p>
              <p className="font-semibold">130</p>
            </div>
            <Progress value={65} />
           </div>
           <div className="space-y-2 mt-4">
            <div className="flex justify-between items-baseline">
              <p className="text-sm text-muted-foreground">Today</p>
              <p className="font-semibold">{fitnessScore}</p>
            </div>
            <Progress value={(fitnessScore/200)*100} />
           </div>
        </CardContent>
       </Card>

    </div>
  );
}

    