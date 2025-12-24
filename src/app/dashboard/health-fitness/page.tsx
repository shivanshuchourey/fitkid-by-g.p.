
"use client";

import React, { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  HeartPulse, Flame, Zap, GlassWater, Utensils, BedDouble, Plus, Download, Activity, Wind, TrendingUp, Notebook, Smile, Meh, Frown
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import Link from 'next/link';
import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import type { Student } from "@/lib/types";
import { useCollection } from "@/firebase/firestore/use-collection";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type Meal = {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
};

type DailyMeals = {
  breakfast: Meal[];
  lunch: Meal[];
  dinner: Meal[];
  snacks: Meal[];
};

type LoggedActivity = {
  name: string;
  duration: number; // in minutes
  intensity: 'low' | 'medium' | 'high';
  caloriesBurned: number;
}

const INTENSITY_MULTIPLIER = {
  low: 3.5,
  medium: 7,
  high: 10,
};

export default function HealthFitnessPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const studentQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'students'), where('parentId', '==', user.uid), limit(1)) : null,
    [user, firestore]
  );
  const { data: students, isLoading: isLoadingStudent } = useCollection<Student>(studentQuery);
  const student = useMemo(() => students?.[0], [students]);

  const [waterIntake, setWaterIntake] = useState(3);
  const [sleepDuration, setSleepDuration] = useState(8);
  
  const [meals, setMeals] = useState<DailyMeals>({
    breakfast: [{ name: "Oatmeal", calories: 150, protein: 5, carbs: 27, fats: 3 }],
    lunch: [],
    dinner: [],
    snacks: [],
  });
  const [mealName, setMealName] = useState("");
  const [mealCalories, setMealCalories] = useState("");
  const [mealProtein, setMealProtein] = useState("");
  const [mealCarbs, setMealCarbs] = useState("");
  const [mealFats, setMealFats] = useState("");
  const [mealType, setMealType] = useState<keyof DailyMeals>("lunch");

  const [loggedActivities, setLoggedActivities] = useState<LoggedActivity[]>([]);
  const [activityName, setActivityName] = useState("");
  const [activityDuration, setActivityDuration] = useState("");
  const [activityIntensity, setActivityIntensity] = useState<'low' | 'medium' | 'high'>('medium');

  const [mood, setMood] = useState<'happy' | 'neutral' | 'sad' | null>(null);
  const [energyLevel, setEnergyLevel] = useState<string>('5');
  const [journalNotes, setJournalNotes] = useState('');

  const { toast } = useToast();

  const totalCaloriesConsumed = Object.values(meals)
    .flat()
    .reduce((total, meal) => total + meal.calories, 0);

  const totalCaloriesBurned = loggedActivities.reduce((total, activity) => total + activity.caloriesBurned, student?.caloriesBurned || 0);

  const fitnessScore = student?.fitnessScore || 0;
  const fitnessProgress = (fitnessScore / 1000) * 100;
  const calorieGoal = 2000;
  const calorieProgress = (totalCaloriesConsumed / calorieGoal) * 100;

  const handleAddMeal = (e: React.FormEvent) => {
    e.preventDefault();
    const calories = parseInt(mealCalories);
    const protein = parseInt(mealProtein) || 0;
    const carbs = parseInt(mealCarbs) || 0;
    const fats = parseInt(mealFats) || 0;

    if (!mealName || !calories) {
        toast({ variant: "destructive", title: "Missing fields", description: "Please enter food name and calories."});
        return;
    }
    const newMeal: Meal = { name: mealName, calories, protein, carbs, fats };
    setMeals(prevMeals => ({
        ...prevMeals,
        [mealType]: [...prevMeals[mealType], newMeal]
    }));
    setMealName("");
    setMealCalories("");
    setMealProtein("");
    setMealCarbs("");
    setMealFats("");
    toast({ title: "Meal Logged!", description: `${newMeal.name} has been added to ${mealType}.`});
  }

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    const duration = parseInt(activityDuration);
    if (!activityName || !duration) {
        toast({ variant: "destructive", title: "Missing fields", description: "Please enter activity name and duration."});
        return;
    }
    const weightKg = student?.weight || 45; // Default to 45kg if not available
    const caloriesBurned = Math.round((duration * (INTENSITY_MULTIPLIER[activityIntensity] * 3.5 * weightKg)) / 200);

    const newActivity: LoggedActivity = { name: activityName, duration, intensity: activityIntensity, caloriesBurned };
    setLoggedActivities(prev => [...prev, newActivity]);
    setActivityName("");
    setActivityDuration("");
    toast({ title: "Activity Logged!", description: `${activityName} for ${duration} minutes.`});
  }
  
  const handleLogJournal = () => {
    if (!mood) {
      toast({ variant: 'destructive', title: 'Mood not selected', description: 'Please select a mood to log your journal.' });
      return;
    }
    toast({ title: 'Journal Entry Saved!', description: 'Your feelings and notes have been logged for today.' });
    // In a real app, you would save this to Firestore
    console.log({ mood, energyLevel, journalNotes });
  }

  if (isLoadingStudent) {
    return (
      <div className="flex flex-col gap-8">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full lg:col-span-2" />
          <Skeleton className="h-80 w-full lg:col-span-3" />
        </div>
      </div>
    );
  }

  if (!student) {
    return (
       <div className="flex flex-col items-center justify-center h-[60vh] text-center p-4">
            <Card className="max-w-md">
              <CardHeader>
                <CardTitle>No Student Profile Found</CardTitle>
                <CardDescription>To use the health and fitness dashboard, you need to register a student first. This will unlock personalized tracking and reports.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                    <Link href="/dashboard/registration">Register a Student</Link>
                </Button>
              </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <HeartPulse className="h-8 w-8 text-primary" />
              Health & Fitness Dashboard
            </h1>
            <p className="text-muted-foreground">
              A complete overview of {student.fullName}'s well-being.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/dashboard/fitness-score">
              <TrendingUp className="mr-2 h-4 w-4" />
              Full Fitness Assessment
            </Link>
          </Button>
        </div>
      </div>

       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Fitness Score</CardTitle>
                <CardDescription>Overall score based on Khelo India protocol.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center gap-4 text-center">
                <div className="relative h-32 w-32">
                  <svg className="h-full w-full" viewBox="0 0 36 36">
                    <path className="text-gray-200 stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" />
                    <path className="text-primary stroke-current" strokeDasharray={`${fitnessProgress}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeLinecap="round" strokeWidth="3" transform="rotate(-90 18 18)" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-primary">{fitnessScore}</span>
                    <span className="text-xs text-muted-foreground">Points</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <span>{totalCaloriesBurned.toLocaleString()} Total Calories Burned</span>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Activity /> Log Daily Activity</CardTitle>
                <CardDescription>Add exercises to track calories and earn points.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddActivity} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                    <div className="space-y-1">
                      <Label htmlFor="activityName">Activity Name</Label>
                      <Input id="activityName" placeholder="e.g., Running" value={activityName} onChange={(e) => setActivityName(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="activityDuration">Duration (minutes)</Label>
                      <Input id="activityDuration" type="number" placeholder="e.g., 30" value={activityDuration} onChange={(e) => setActivityDuration(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="activityIntensity">Intensity</Label>
                      <Select value={activityIntensity} onValueChange={(val: 'low'|'medium'|'high') => setActivityIntensity(val)}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button type="submit" className="w-full sm:col-span-3">
                      <Plus className="mr-2 h-4 w-4" /> Log Activity
                    </Button>
                </form>
              </CardContent>
               <CardFooter className="flex flex-col items-start gap-2 text-sm">
                  <h4 className="font-semibold">Logged Activities:</h4>
                  {loggedActivities.length > 0 ? (
                    <ul className="list-disc pl-5 text-muted-foreground">
                      {loggedActivities.map((act, i) => <li key={i}>{act.name} ({act.duration} mins) - {act.caloriesBurned} kcal</li>)}
                    </ul>
                  ) : <p className="text-muted-foreground">No activities logged yet today.</p>}
               </CardFooter>
            </Card>
       </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Utensils /> Nutrition Tracker</CardTitle>
            <CardDescription>Log daily meals to monitor calorie and macro intake. Daily Goal: {calorieGoal} kcal</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            <form onSubmit={handleAddMeal} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 col-span-2">
                  <Label htmlFor="mealType">Meal Type</Label>
                  <Select id="mealType" value={mealType} onValueChange={(e) => setMealType(e as keyof DailyMeals)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="breakfast">Breakfast</SelectItem>
                      <SelectItem value="lunch">Lunch</SelectItem>
                      <SelectItem value="dinner">Dinner</SelectItem>
                      <SelectItem value="snacks">Snacks</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1 col-span-2">
                  <Label htmlFor="mealName">Food Name</Label>
                  <Input id="mealName" placeholder="e.g., Apple" value={mealName} onChange={(e) => setMealName(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="mealCalories">Calories (kcal)</Label>
                  <Input id="mealCalories" type="number" placeholder="e.g., 95" value={mealCalories} onChange={(e) => setMealCalories(e.target.value)} />
                </div>
                 <div className="space-y-1">
                  <Label htmlFor="mealProtein">Protein (g)</Label>
                  <Input id="mealProtein" type="number" placeholder="e.g., 10" value={mealProtein} onChange={(e) => setMealProtein(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="mealCarbs">Carbs (g)</Label>
                  <Input id="mealCarbs" type="number" placeholder="e.g., 25" value={mealCarbs} onChange={(e) => setMealCarbs(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="mealFats">Fats (g)</Label>
                  <Input id="mealFats" type="number" placeholder="e.g., 5" value={mealFats} onChange={(e) => setMealFats(e.target.value)} />
                </div>
              </div>
              <Button type="submit" className="w-full"><Plus className="mr-2 h-4 w-4" /> Log Meal</Button>
            </form>
            <div className="space-y-4 rounded-lg bg-secondary/30 p-4 border">
              <h4 className="font-semibold text-center">Today's Calorie Intake</h4>
              <div className="text-center">
                  <p className="text-3xl font-bold text-primary">{totalCaloriesConsumed.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">/ {calorieGoal.toLocaleString()} kcal</p>
              </div>
              <Progress value={calorieProgress} />
              <div className="space-y-2 text-xs text-muted-foreground">
                  <p><span className="font-medium text-foreground">Breakfast:</span> {meals.breakfast.map(m => m.name).join(', ') || '...'}</p>
                  <p><span className="font-medium text-foreground">Lunch:</span> {meals.lunch.map(m => m.name).join(', ') || '...'}</p>
                  <p><span className="font-medium text-foreground">Dinner:</span> {meals.dinner.map(m => m.name).join(', ') || '...'}</p>
                  <p><span className="font-medium text-foreground">Snacks:</span> {meals.snacks.map(m => m.name).join(', ') || '...'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Notebook /> Daily Journal</CardTitle>
              <CardDescription>Log mood, energy, and symptoms for a holistic health view.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>How are you feeling today?</Label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <Button variant={mood === 'happy' ? 'default' : 'outline'} onClick={() => setMood('happy')} className={`h-16 flex-col gap-1 ${mood === 'happy' ? 'border-primary border-2' : ''}`}><Smile className="h-6 w-6"/>Happy</Button>
                  <Button variant={mood === 'neutral' ? 'default' : 'outline'} onClick={() => setMood('neutral')} className={`h-16 flex-col gap-1 ${mood === 'neutral' ? 'border-primary border-2' : ''}`}><Meh className="h-6 w-6"/>Neutral</Button>
                  <Button variant={mood === 'sad' ? 'default' : 'outline'} onClick={() => setMood('sad')} className={`h-16 flex-col gap-1 ${mood === 'sad' ? 'border-primary border-2' : ''}`}><Frown className="h-6 w-6"/>Sad</Button>
                </div>
              </div>
               <div>
                  <Label htmlFor="energyLevel">Energy Level (1-10)</Label>
                  <Input id="energyLevel" type="range" min="1" max="10" value={energyLevel} onChange={(e) => setEnergyLevel(e.target.value)} />
                  <p className="text-center text-sm text-muted-foreground">{energyLevel}</p>
               </div>
               <div>
                  <Label htmlFor="journalNotes">Symptoms or Notes</Label>
                  <Textarea id="journalNotes" placeholder="e.g., Feeling a little tired, slight headache..." value={journalNotes} onChange={(e) => setJournalNotes(e.target.value)} />
               </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleLogJournal} className="w-full">Save Today's Journal</Button>
            </CardFooter>
          </Card>
          
          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><GlassWater /> Hydration</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-center">
                   <div className="flex justify-center gap-1.5 sm:gap-2">
                      {Array.from({ length: 8 }).map((_, i) => <GlassWater key={i} className={`h-8 w-8 sm:h-10 sm:w-10 transition-colors ${i < waterIntake ? 'text-blue-500 fill-blue-200' : 'text-gray-300'}`} />)}
                  </div>
                  <p className="text-md font-bold">{waterIntake} / 8 glasses</p>
                   <Button onClick={() => setWaterIntake(prev => Math.min(prev + 1, 8))} size="sm"><Plus className="mr-2 h-4 w-4" /> Log a Glass</Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><BedDouble /> Sleep</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-center">
                  <p className="text-4xl font-bold">{sleepDuration}<span className="text-lg text-muted-foreground">hrs</span></p>
                  <p className="text-muted-foreground text-sm">Last Night's Sleep</p>
                  <Button onClick={() => setSleepDuration(prev => prev + 0.5)} size="sm"><Plus className="mr-2 h-4 w-4" /> Add 30min</Button>
              </CardContent>
            </Card>
          </div>
        </div>

       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Wind /> Weekly Summary</CardTitle>
          <CardDescription>Your child's average performance over the last 7 days.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
           <div className="p-4 bg-secondary/30 rounded-lg">
             <p className="text-sm text-muted-foreground">Avg. Sleep</p>
             <p className="text-2xl font-bold">7.5 <span className="text-base text-muted-foreground">hrs</span></p>
           </div>
           <div className="p-4 bg-secondary/30 rounded-lg">
             <p className="text-sm text-muted-foreground">Avg. Hydration</p>
             <p className="text-2xl font-bold">6 <span className="text-base text-muted-foreground">gl</span></p>
           </div>
           <div className="p-4 bg-secondary/30 rounded-lg">
             <p className="text-sm text-muted-foreground">Avg. Calories In</p>
             <p className="text-2xl font-bold">1,950</p>
           </div>
           <div className="p-4 bg-secondary/30 rounded-lg">
             <p className="text-sm text-muted-foreground">Avg. Calories Out</p>
             <p className="text-2xl font-bold">450</p>
           </div>
        </CardContent>
        <CardFooter>
           <Button className="w-full mt-4">
              <Download className="mr-2 h-4 w-4" />
              Download Full PDF Report
            </Button>
        </CardFooter>
       </Card>
    </div>
  );
}

    