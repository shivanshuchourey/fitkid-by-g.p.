
"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Plus, Heart } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, orderBy, limit } from "firebase/firestore";
import type { Student, Story } from "@/lib/types";
import { useCollection } from "@/firebase/firestore/use-collection";
import { AddStoryDialog } from "@/components/add-story-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { MomentsIcon } from "@/components/feature-icons";
import { getStudentByParentIdQuery } from "@/firebase/firestore/students";

export default function MomentsPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);

  const studentQuery = useMemoFirebase(
    () => (user && firestore ? getStudentByParentIdQuery(firestore, user.uid) : null),
    [user, firestore]
  );
  
  const { data: students, isLoading: isLoadingStudent } = useCollection<Student>(studentQuery);
  const student = useMemo(() => students?.[0], [students]);

  const storiesQuery = useMemoFirebase(
    () =>
      student
        ? query(
            collection(firestore, `students/${student.id}/stories`),
            orderBy("timestamp", "desc"),
            limit(20)
          )
        : null,
    [student, firestore]
  );

  const { data: stories, isLoading: isLoadingStories } = useCollection<Story>(storiesQuery);
  
  const handleOpenDialog = () => {
    if (student) {
      setAddDialogOpen(true);
    }
  };

  return (
    <>
      <div className="flex flex-col gap-8">
        <div className="flex justify-between items-start">
            <div>
                 <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                    <MomentsIcon className="h-8 w-8 text-primary" />
                    Student Moments
                </h1>
                <p className="text-muted-foreground">A timeline of your child's beautiful memories.</p>
            </div>
             <Button onClick={handleOpenDialog} disabled={!student || isLoadingStudent}>
                <Plus className="mr-2 h-4 w-4" />
                Add Moment
            </Button>
        </div>

        {isLoadingStudent && (
            <div className="space-y-4">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
            </div>
        )}

        {!isLoadingStudent && !student && (
            <Card className="flex flex-col items-center justify-center h-[50vh] text-center p-4">
              <CardHeader>
                <CardTitle>No Student Profile Found</CardTitle>
                <CardDescription>To create and view moments, you need to register a student first. This will unlock a personalized timeline of their stories.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild>
                    <Link href="/dashboard/registration">Register a Student</Link>
                </Button>
              </CardContent>
            </Card>
        )}

        {student && (
            <>
                {isLoadingStories && (
                     <div className="space-y-4">
                        <Skeleton className="h-48 w-full" />
                        <Skeleton className="h-48 w-full" />
                    </div>
                )}
                {!isLoadingStories && stories && stories.length === 0 && (
                    <div className="text-center py-16 border-2 border-dashed rounded-lg">
                        <MomentsIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-semibold">No Moments Yet</h3>
                        <p className="mt-2 text-sm text-muted-foreground">Click "Add Moment" to share the first story.</p>
                    </div>
                )}
                <div className="space-y-8">
                    {stories?.map((story, index) => (
                        <div key={story.id} className="flex items-start space-x-4">
                            <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full items-center justify-center bg-secondary">
                                <MomentsIcon className="h-5 w-5 text-secondary-foreground" />
                            </span>
                            <div className="flex-grow space-y-2">
                                 <div className="flex items-center justify-between">
                                    <p className="text-sm font-semibold">{student.fullName}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {formatDistanceToNow(new Date(story.timestamp), { addSuffix: true })}
                                    </p>
                                </div>
                                <Card>
                                    <CardContent className="p-4">
                                        <div className="aspect-video w-full rounded-lg overflow-hidden mb-4">
                                             <Image 
                                                src={story.imageUrl} 
                                                alt={story.title} 
                                                width={600} 
                                                height={400} 
                                                className="w-full h-full object-cover" 
                                                data-ai-hint={story.aiHint}
                                            />
                                        </div>
                                        <h4 className="font-semibold">{story.title}</h4>
                                    </CardContent>
                                    <CardFooter className="p-4">
                                        <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-muted-foreground">
                                            <Heart className="h-4 w-4" /> Like
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </div>
                        </div>
                    ))}
                </div>
            </>
        )}
      </div>
      {student && (
        <AddStoryDialog
            isOpen={isAddDialogOpen}
            setIsOpen={setAddDialogOpen}
            studentId={student.id}
            parentId={student.parentId}
        />
      )}
    </>
  );
}
