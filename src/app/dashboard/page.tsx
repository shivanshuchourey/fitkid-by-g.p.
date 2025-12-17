
"use client";

import Link from "next/link";
import React, { useMemo } from "react";
import {
  Flame,
  Zap,
  GlassWater,
  BedDouble,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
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
} from "@/components/feature-icons";
import { Badge } from "@/components/ui/badge";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import type { Student } from "@/lib/types";


const academicFeatures = [
  {
    title: "Live Classroom",
    Icon: LiveClassroomIcon,
    href: "/dashboard/streaming",
    color: "bg-red-500",
  },
  {
    title: "AI Study Notes",
    Icon: AIStudyNotesIcon,
    href: "/dashboard/notes",
    color: "bg-blue-500",
  },
  {
    title: "Class Recordings",
    Icon: ClassRecordingsIcon,
    href: "/dashboard/recordings",
    color: "bg-green-500",
  },
  {
    title: "Homework",
    Icon: HomeworkIcon,
    href: "/dashboard/homework",
    color: "bg-yellow-500",
  },
  {
    title: "Parent-Teacher Chat",
    Icon: ParentTeacherChatIcon,
    href: "/dashboard/chat",
    color: "bg-purple-500",
  },
  {
    title: "Tuition Classes",
    Icon: TuitionClassesIcon,
    href: "/dashboard/tuition",
    color: "bg-pink-500",
  },
];

const wellnessFeatures = [
    {
        title: "Sports",
        Icon: SportsIcon,
        href: "/dashboard/sports",
        color: "bg-indigo-500",
    },
     {
        title: "Arts",
        Icon: ArtsIcon,
        href: "/dashboard/arts",
        color: "bg-lime-500",
    },
    {
        title: "Music",
        Icon: MusicIcon,
        href: "/dashboard/music",
        color: "bg-rose-500",
    },
    {
        title: "Videos",
        Icon: VideosIcon,
        href: "/dashboard/videos",
        color: "bg-orange-500",
    },
    {
        title: "Games",
        Icon: GamesIcon,
        href: "/dashboard/games",
        color: "bg-teal-500",
    },
    {
        title: "Screen Time",
        Icon: ScreenTimeIcon,
        href: "/dashboard/screentime",
        color: "bg-cyan-500",
    },
    {
        title: "Content Filter",
        Icon: ContentFilterIcon,
        href: "/dashboard/content-filter",
        color: "bg-red-500",
    },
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

  const studentQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, "students"),
      where("parentId", "==", user.uid),
      limit(1)
    );
  }, [user, firestore]);

  const { data: students, isLoading: isLoadingStudent } = useCollection<Student>(studentQuery);
  const student = students?.[0];

  const fitnessScore = student?.fitnessScore || 0;
  const caloriesBurned = student?.caloriesBurned || 0;
  const waterIntake = 3; // Example data
  const sleepDuration = 8; // Example data
  const fitnessProgress = (fitnessScore / 1000) * 100;

  const stats = [
    {
      label: "Fitness Score",
      value: fitnessScore,
      unit: "Points",
      Icon: Zap,
      color: "text-yellow-500"
    },
    {
      label: "Calories Burned",
      value: caloriesBurned,
      unit: "kcal",
      Icon: Flame,
       color: "text-orange-500"
    },
    {
      label: "Water Intake",
      value: waterIntake,
      unit: "/ 8 glasses",
      Icon: GlassWater,
       color: "text-blue-500"
    },
    {
      label: "Sleep",
      value: sleepDuration,
      unit: "hours",
      Icon: BedDouble,
       color: "text-purple-500"
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome Back, Jane!
        </h1>
        <p className="text-muted-foreground">
          {isLoadingStudent && "Loading student data..."}
          {student && `Here's a summary of ${student.fullName}'s day.`}
          {!isLoadingStudent && !student && "Here's a summary of your child's day. (No student profile found)"}
        </p>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {stats.map((stat) => (
            <CarouselItem key={stat.label} className="md:basis-1/2 lg:basis-1/3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                     <stat.Icon className={`h-5 w-5 ${stat.color}`} />
                    {stat.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{stat.value}<span className="text-lg text-muted-foreground">{stat.unit}</span></p>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
      
      <div className="space-y-6">
        <h2 className="text-xl font-semibold tracking-tight">Academics & Activities</h2>
        <div className="relative">
             <div className="flex w-full space-x-4 pb-4 overflow-x-auto">
                {academicFeatures.map((feature) => (
                    <Link href={feature.href} key={feature.title} className="flex-shrink-0 w-32">
                        <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center">
                            <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                                <div className={`p-2.5 rounded-full ${feature.color}`}>
                                <feature.Icon className="h-7 w-7 text-white" />
                                </div>
                                <p className="mt-2 font-semibold text-xs group-hover:text-primary transition-colors">{feature.title}</p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
             </div>
        </div>
      </div>
       <div className="space-y-6">
        <h2 className="text-xl font-semibold tracking-tight">Health & Wellness</h2>
        <div className="relative">
             <div className="flex w-full space-x-4 pb-4 overflow-x-auto">
                {wellnessFeatures.map((feature) => (
                    <Link href={feature.href} key={feature.title} className="flex-shrink-0 w-32">
                        <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center">
                            <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                                <div className={`p-2.5 rounded-full ${feature.color}`}>
                                <feature.Icon className="h-7 w-7 text-white" />
                                </div>
                                <p className="mt-2 font-semibold text-xs group-hover:text-primary transition-colors">{feature.title}</p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
             </div>
        </div>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Today's Schedule</CardTitle>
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
  );
}
