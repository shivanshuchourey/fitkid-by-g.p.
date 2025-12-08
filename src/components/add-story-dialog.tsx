
"use client";

import { useState } from "react";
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
import { Loader2, UploadCloud, Wand2, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { addStory } from "@/firebase/firestore/stories";
import { useFirestore, useUser } from "@/firebase";
import type { Student } from "@/lib/types";
import { analyzeStoryImage } from "@/ai/flows/story-analyzer";

type AddStoryDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  student: Student;
};

export function AddStoryDialog({ open, onOpenChange, student }: AddStoryDialogProps) {
  const firestore = useFirestore();
  const { user } = useUser();
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [title, setTitle] = useState("");
  const [aiHint, setAiHint] = useState("");
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      
      // Automatically trigger AI analysis
      handleAnalyzeImage(selectedFile);
    }
  };

  const handleAnalyzeImage = async (imageFile: File) => {
    setIsAiLoading(true);
    setTitle("");
    setAiHint("");
    try {
      const reader = new FileReader();
      reader.readAsDataURL(imageFile);
      reader.onloadend = async () => {
        const imageDataUri = reader.result as string;
        const result = await analyzeStoryImage({ imageDataUri });
        setTitle(result.title);
        setAiHint(result.aiHint);
        setIsAiLoading(false);
      };
      reader.onerror = () => {
        throw new Error("Failed to read the file.");
      };
    } catch (error) {
      console.error("Error analyzing image:", error);
      toast({
        title: "AI Analysis Failed",
        description: "Could not generate a title. Please enter one manually.",
        variant: "destructive",
      });
      setIsAiLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title || !user || !firestore || !student) {
      toast({
        title: "Missing Information",
        description: "Please upload an image and provide a title.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);

    try {
      // In a real app, you'd upload the file to Firebase Storage and get a URL.
      // For this demo, we'll use the local preview URL, which will be temporary.
      // A more robust solution is needed for production.
      const imageUrl = previewUrl!; 

      await addStory(firestore, {
        studentId: student.id,
        parentId: user.uid,
        title,
        imageUrl,
        aiHint,
        // The timestamp will be added by the backend function
      });
      
      toast({
        title: "Story Added!",
        description: "Your new moment has been saved.",
      });

      // Reset form and close dialog
      setFile(null);
      setFileName("");
      setPreviewUrl(null);
      setTitle("");
      setAiHint("");
      onOpenChange(false);
    } catch (error) {
      console.error("Error adding story:", error);
       toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "An error occurred while saving the story.",
      });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a New Story</DialogTitle>
          <DialogDescription>
            Upload a photo and a title to create a new story for {student.fullName}.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="picture">Picture</Label>
            <div className="relative">
                <Button asChild variant="outline" className="w-full justify-start text-muted-foreground">
                    <div>
                    <UploadCloud className="mr-2 h-4 w-4" />
                    {fileName || "Click to upload an image..."}
                    </div>
                </Button>
                <Input id="picture" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} accept="image/*" />
            </div>
             {previewUrl && <img src={previewUrl} alt="Preview" className="mt-4 rounded-md aspect-video object-cover" />}
          </div>
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="title">Title</Label>
            <div className="relative">
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="A fun day at the park..." />
                {isAiLoading && <Wand2 className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 animate-pulse" />}
            </div>
            <p className="text-xs text-muted-foreground">An AI-generated title will appear here after you upload an image.</p>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting || isAiLoading}>
                {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Plus className="mr-2 h-4 w-4" /> Add Story</>}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
