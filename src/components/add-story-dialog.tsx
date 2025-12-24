"use client";

import React, { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, UploadCloud, Wand2, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useFirestore } from "@/firebase";
import { addDoc, collection } from "firebase/firestore";
import Image from "next/image";
import { v4 as uuidv4 } from "uuid";
import { analyzeStoryImage } from "@/ai/flows/story-analyzer";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

interface AddStoryDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  studentId: string;
  parentId: string;
}

export function AddStoryDialog({ isOpen, setIsOpen, studentId, parentId }: AddStoryDialogProps) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [aiHint, setAiHint] = useState("");

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalyzeImage = async () => {
    if (!file) {
      toast({ title: "No image selected", variant: "destructive" });
      return;
    }
    setIsAnalyzing(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        const imageDataUri = reader.result as string;
        const result = await analyzeStoryImage({ imageDataUri });
        setTitle(result.title);
        setAiHint(result.aiHint);
        toast({ title: "Analysis Complete!", description: "A title and hint have been generated for you." });
      };
    } catch (error) {
      console.error(error);
      toast({ title: "Analysis failed", description: "Could not analyze the image.", variant: "destructive" });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = async () => {
    if (!firestore || !file || !title) {
      toast({ title: "Missing Information", description: "Please add an image and a title.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    
    // In a real app, you would upload the file to Firebase Storage first
    // For this demo, we'll use a placeholder URL from the preview (Data URL)
    const imageUrl = preview!; 

    const storyData = {
      id: uuidv4(),
      studentId,
      parentId,
      title,
      imageUrl,
      aiHint,
      timestamp: new Date().toISOString(),
    };

    try {
      const storiesCollectionRef = collection(firestore, `students/${studentId}/stories`);
      await addDoc(storiesCollectionRef, storyData)
      .catch(error => {
        const permissionError = new FirestorePermissionError({
            path: storiesCollectionRef.path,
            operation: 'create',
            requestResourceData: storyData,
        });
        errorEmitter.emit('permission-error', permissionError);
        throw permissionError;
      });

      toast({ title: "Moment Created!", description: "Your new story has been added to the timeline." });
      handleClose();
    } catch (error) {
      console.error("Failed to create story:", error);
      toast({ title: "Submission Failed", description: "Could not save the story.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFile(null);
    setPreview(null);
    setTitle("");
    setAiHint("");
    setIsAnalyzing(false);
    setIsSubmitting(false);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a New Moment</DialogTitle>
          <DialogDescription>
            Upload a photo and add a title to create a new memory for your child's timeline.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label>Photo</Label>
            <div
              className="aspect-video w-full rounded-md border-2 border-dashed border-muted-foreground/30 flex items-center justify-center cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              {preview ? (
                <Image src={preview} alt="Preview" width={400} height={225} className="object-cover rounded-md" />
              ) : (
                <div className="text-center text-muted-foreground">
                  <UploadCloud className="mx-auto h-8 w-8" />
                  <p>Click to upload</p>
                </div>
              )}
            </div>
            <Input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
          
          <Button onClick={handleAnalyzeImage} disabled={!file || isAnalyzing} variant="outline" size="sm">
            {isAnalyzing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate Title with AI
          </Button>

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Fun day at the park" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={isSubmitting || !file || !title}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Moment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
