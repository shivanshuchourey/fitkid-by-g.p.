
"use client";

import Link from "next/link";
import React from "react";
import {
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
  HealthAndFitnessIcon,
} from "@/components/feature-icons";
import { PoseCorrectorIcon } from "@/components/premium-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit, getDocs, doc } from "firebase/firestore";
import type { Student } from "@/lib/types";
import { useDoc } from "@/firebase/firestore/use-doc";
import { getStudentDocRefByParentId } from "@/firebase/firestore/students";
import { Skeleton } from "@/components/ui/skeleton";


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
    title: "Sports",
    description: "Explore sports academies and activities.",
    Icon: SportsIcon,
    href: "/dashboard/sports",
    color: "from-indigo-400 to-indigo-600",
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
  {
    title: "AI Pose Corrector",
    description: "Get real-time feedback on exercise form.",
    Icon: PoseCorrectorIcon, 
    href: "/dashboard/pose-corrector",
    color: "from-sky-400 to-sky-600",
  }
];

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

  const [studentId, setStudentId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (user && firestore) {
      const q = query(collection(firestore, "students"), where("parentId", "==", user.uid), limit(1));
      getDocs(q).then((snapshot) => {
        if (!snapshot.empty) {
          setStudentId(snapshot.docs[0].id);
        }
      });
    }
  }, [user, firestore]);

  const studentDocRef = useMemoFirebase(() => {
    if (!firestore || !studentId) return null;
    return doc(firestore, 'students', studentId);
  }, [firestore, studentId]);

  const { data: student, isLoading: isLoadingStudent } = useDoc<Student>(studentDocRef);

  const fitnessScore = student?.fitnessScore ?? 0;
  const caloriesBurned = student?.caloriesBurned ?? 0;
  const fitnessProgress = (fitnessScore / 1000) * 100;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Student Dashboard
        </h1>
        <p className="text-muted-foreground">
          {"Here's a summary of your child's day."}
        </p>
      </div>

      <div className="space-y-6">
        {isLoadingStudent ? (
          <Skeleton className="h-48 w-full" />
        ) : (
        <Link href="/dashboard/health-fitness">
          <Card className="bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><HealthAndFitnessIcon className="h-8 w-8" /> Health Score</CardTitle>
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
        )}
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

       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
              <Link href={feature.href} className="group" key={index}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-4 flex flex-col items-center text-center justify-center h-full">
                    <div className={`p-3 rounded-full bg-gradient-to-br ${feature.color}`}>
                      <feature.Icon className="h-10 w-10 text-white" />
                    </div>
                    <p className="mt-3 font-semibold text-base group-hover:text-primary transition-colors">{feature.title}</p>
                     <p className="text-xs text-muted-foreground mt-1 h-8">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
          ))}
      </div>
    </div>
  );
}
