

"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  Heart,
  Plus,
  Flame,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LiveClassroomIcon,
  AIStudyNotesIcon,
  ClassRecordingsIcon,
  HomeworkIcon,
  ParentTeacherChatIcon,
  TuitionClassesIcon,
  ContentFilterIcon,
  GamesIcon,
  SportsIcon,
  ArtsIcon,
  MusicIcon,
  ScreenTimeIcon,
  VideosIcon,
  MomentsIcon,
  HealthAndFitnessIcon,
} from "@/components/feature-icons";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useCollection, useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, orderBy, limit } from "firebase/firestore";
import type { Student, Story } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";
import { AddStoryDialog } from "@/components/add-story-dialog";

const features = [
  {
    title: "Live Classroom",
    description: "Watch your child's class in real-time.",
    Icon: LiveClassroomIcon,
    href: "/dashboard/streaming",
    color: "from-red-400 to-red-600",
  },
  {
    title: "AI Study Notes",
    description: "Generate notes from class recordings.",
    Icon: AIStudyNotesIcon,
    href: "/dashboard/notes",
    color: "from-blue-400 to-blue-600",
  },
  {
    title: "Class Recordings",
    description: "Access and review past class sessions.",
    Icon: ClassRecordingsIcon,
    href: "/dashboard/recordings",
    color: "from-green-400 to-green-600",
  },
  {
    title: "Homework",
    description: "View and track assignments.",
    Icon: HomeworkIcon,
    href: "/dashboard/homework",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    title: "Parent-Teacher Chat",
    description: "Communicate directly with teachers.",
    Icon: ParentTeacherChatIcon,
    href: "/dashboard/chat",
    color: "from-purple-400 to-purple-600",
  },
  {
    title: "Tuition Classes",
    description: "Manage and view extra classes.",
    Icon: TuitionClassesIcon,
    href: "/dashboard/tuition",
    color: "from-pink-400 to-pink-600",
  },
  {
    title: "Videos",
    description: "Watch educational videos.",
    Icon: VideosIcon,
    href: "/dashboard/videos",
    color: "from-orange-400 to-orange-600",
  },
  {
    title: "Screen Time",
    description: "Set daily limits and monitor usage.",
    Icon: ScreenTimeIcon,
    href: "/dashboard/screentime",
    color: "from-cyan-400 to-cyan-600",
  },
  {
    title: "Content Filter",
    description: "Manage and filter content.",
    Icon: ContentFilterIcon,
    href: "/dashboard/content-filter",
    color: "from-red-400 to-red-600",
  },
  {
    title: "Games",
    description: "Play fun, educational games.",
    Icon: GamesIcon,
    href: "/dashboard/games",
    color: "from-teal-400 to-teal-600",
  },
  {
    title: "Arts",
    description: "Discover creative arts and craft classes.",
    Icon: ArtsIcon,
    href: "/dashboard/arts",
    color: "from-lime-400 to-lime-600",
  },
  {
    title: "Music",
    description: "Find music lessons and schools.",
    Icon: MusicIcon,
    href: "/dashboard/music",
    color: "from-rose-400 to-rose-600",
  },
];

const sportsFeature = {
    title: "Sports",
    description: "Explore sports academies and activities.",
    Icon: SportsIcon,
    href: "/dashboard/sports",
    color: "from-indigo-400 to-indigo-600",
};

const todaySchedule = [
    { time: "9:00 AM", subject: "Math - Algebra", status: "Finished" },
    { time: "10:15 AM", subject: "Science - Photosynthesis", status: "Finished" },
    { time: "11:30 AM", subject: "Recess", status: "Ongoing" },
    { time: "1:00 PM", subject: "History - The Roman Empire", status: "Upcoming" },
    { time: "2:15 PM", subject: "English - Verb Tenses", status: "Upcoming" },
];

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [isAddStoryOpen, setIsAddStoryOpen] = useState(false);

  const studentQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'students'), where('parentId', '==', user.uid), limit(1)) : null,
    [user, firestore]
  );
  const { data: students, isLoading: isLoadingStudent } = useCollection<Student>(studentQuery);
  const student = students?.[0];

  const storiesQuery = useMemoFirebase(
    () => student ? query(collection(firestore, 'stories'), where('studentId', '==', student.id), orderBy('timestamp', 'desc'), limit(10)) : null,
    [student, firestore]
  );
  const { data: stories, isLoading: isLoadingStories } = useCollection<Story>(storiesQuery);

  const fitnessScore = student?.fitnessScore || 0;
  const caloriesBurned = student?.caloriesBurned || 0;
  const fitnessProgress = (fitnessScore / 1000) * 100;

  return (
    <div className="flex flex-col gap-8">
      {student && <AddStoryDialog open={isAddStoryOpen} onOpenChange={setIsAddStoryOpen} student={student} />}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Student Dashboard
        </h1>
        <p className="text-muted-foreground">
          {student ? `Here's a summary of ${student.fullName}'s day.` : "Here's a summary of your child's day."}
        </p>
      </div>

      <div className="space-y-6">
        <Link href="/dashboard/health-fitness">
          <Card className="bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><HealthAndFitnessIcon className="h-8 w-8" /> Health & Fitness Zone</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div className="flex flex-col items-center">
                   <div className="relative h-24 w-24">
                      <svg className="h-full w-full" viewBox="0 0 36 36">
                        <path
                          className="text-white/20 stroke-current"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          strokeWidth="3"
                        />
                        <path
                          className="text-white stroke-current"
                          strokeDasharray={`${fitnessProgress}, 100`}
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          strokeLinecap="round"
                          strokeWidth="3"
                          transform="rotate(-90 18 18)"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold">{fitnessScore}</span>
                        <span className="text-xs">Points</span>
                      </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="h-6 w-6 text-yellow-300" />
                  <div>
                    <p className="font-bold text-xl">{caloriesBurned}</p>
                    <p className="text-xs">Calories Burned</p>
                  </div>
                </div>
                <Button variant="secondary" className="bg-white/20 text-white hover:bg-white/30">View Details</Button>
            </CardContent>
          </Card>
        </Link>
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Heart />Recent Stories</CardTitle>
                <CardDescription>A look back at your child's recent moments.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-4 overflow-x-auto pb-4">
                 <div className="flex flex-col items-center gap-2 flex-shrink-0">
                    <button onClick={() => setIsAddStoryOpen(true)} className="h-16 w-16 rounded-full bg-muted flex items-center justify-center ring-2 ring-dashed ring-muted-foreground hover:bg-secondary transition-colors" disabled={!student}>
                        <Plus className="h-8 w-8 text-muted-foreground" />
                    </button>
                    <span className="text-xs font-medium">Add Story</span>
                </div>
               {stories && stories.map(story => (
                   <div key={story.id} className="flex flex-col items-center gap-2 flex-shrink-0 text-center w-24">
                        <Avatar className="h-16 w-16 ring-2 ring-pink-400 ring-offset-2 ring-offset-background">
                           <AvatarImage src={story.imageUrl} alt={story.title} data-ai-hint={story.aiHint} />
                           <AvatarFallback>{story.title.charAt(0)}</AvatarFallback>
                        </Avatar>
                       <div className="w-full">
                         <p className="text-xs font-medium truncate w-full">{story.title}</p>
                         <p className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(story.timestamp), { addSuffix: true })}</p>
                       </div>
                   </div>
               ))}
            </CardContent>
        </Card>
         <Card>
          <CardHeader className="text-center">
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>
              A look at your child's classes for today.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaySchedule.map(item => (
                <div key={item.subject} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 rounded-lg bg-secondary/50 gap-2">
                    <div className="flex items-center gap-4">
                        <p className="font-semibold text-primary sm:w-20">{item.time}</p>
                        <p className="text-sm">{item.subject}</p>
                    </div>
                    <Badge variant={item.status === 'Finished' ? 'default' : item.status === 'Ongoing' ? 'secondary' : 'outline'} className="self-start sm:self-center whitespace-nowrap">
                        {item.status}
                    </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Link href={sportsFeature.href} className="group">
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-accent to-purple-500 text-white">
                    <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                        <sportsFeature.Icon className="h-20 w-20" />
                        <p className="mt-4 font-bold text-2xl">{sportsFeature.title}</p>
                        <p className="text-sm text-indigo-100 mt-1 h-8">
                        {sportsFeature.description}
                        </p>
                    </CardContent>
                </Card>
            </Link>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {features.slice(0, 6).map((feature) => (
                <Link href={feature.href} key={feature.title} className="group">
                    <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-3 flex flex-col items-center text-center justify-center h-full">
                        <div className={`p-2.5 rounded-full bg-gradient-to-br ${feature.color}`}>
                        <feature.Icon className="h-8 w-8 text-white" />
                        </div>
                        <p className="mt-2 font-semibold text-sm group-hover:text-primary transition-colors">{feature.title}</p>
                    </CardContent>
                    </Card>
                </Link>
                ))}
            </div>
        </div>
    </div>
  );
}
