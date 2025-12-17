
"use client";

import { useState, useRef, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { Target, Zap, CheckCircle, XCircle } from "lucide-react";
import { PoseCorrectorIcon } from '@/components/premium-icons';

const exercises = [
    { value: "push-up", label: "Push-ups" },
    { value: "squat", label: "Squats" },
    { value: "plank", label: "Plank" },
    { value: "wall-sit", label: "Wall Sit" },
    { value: "sit-up", label: "Sit-ups / Curl-ups" },
];

export default function PoseCorrectorPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState("push-up");
  const [repCount, setRepCount] = useState(0);
  const [feedback, setFeedback] = useState<{type: "success" | "error", message: string} | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isSessionActive) {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error("Error accessing camera:", error);
          setHasCameraPermission(false);
          setIsSessionActive(false);
          toast({
            variant: "destructive",
            title: "Camera Access Denied",
            description: "Please enable camera permissions in your browser settings to use this feature.",
          });
        }
      };
      getCameraPermission();
    } else {
        // Stop camera stream when session is not active
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    }
  }, [isSessionActive, toast]);

  const handleStartSession = () => {
    setRepCount(0);
    setFeedback(null);
    setIsSessionActive(true);
    // Simulate feedback for demo purposes
    setTimeout(() => setFeedback({type: 'success', message: 'Great form! Keep it up.'}), 3000);
    setTimeout(() => {
        setRepCount(1);
        setFeedback({type: 'error', message: 'Keep your back straight.'});
    }, 6000);
  };

  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <PoseCorrectorIcon className="h-8 w-8 text-primary" />
          AI Pose Corrector
        </h1>
        <p className="text-muted-foreground">
          Get real-time feedback on your exercise form using AI motion tracking.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Live Fitness Test</CardTitle>
          <CardDescription>Select an exercise and start the session to get AI-powered feedback.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="aspect-video w-full bg-slate-900 rounded-lg overflow-hidden relative flex items-center justify-center">
                <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                {!isSessionActive && (
                    <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
                        <Target className="h-16 w-16 text-white/50 mb-4" />
                        <h3 className="text-xl font-bold text-white">Start Your Session</h3>
                        <p className="text-white/80">The camera feed will appear here.</p>
                    </div>
                )}
            </div>

             {!hasCameraPermission && isSessionActive && (
              <Alert variant="destructive">
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>
                  Please allow camera access in your browser settings to display the live video feed. The page might need a refresh after granting permissions.
                </AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select onValueChange={setSelectedExercise} defaultValue={selectedExercise} disabled={isSessionActive}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select an exercise" />
                    </SelectTrigger>
                    <SelectContent>
                        {exercises.map(ex => (
                            <SelectItem key={ex.value} value={ex.value}>{ex.label}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                 {isSessionActive ? (
                    <Button onClick={() => setIsSessionActive(false)} variant="destructive" size="lg">
                        <XCircle className="mr-2" /> Stop Session
                    </Button>
                ) : (
                    <Button onClick={handleStartSession} size="lg">
                        <Zap className="mr-2" /> Start Session
                    </Button>
                )}
            </div>
        </CardContent>
      </Card>
      
      {isSessionActive && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Rep Counter</CardTitle>
                    <CardDescription>AI-powered automatic rep counting.</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-7xl font-extrabold text-primary">{repCount}</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Real-time Feedback</CardTitle>
                    <CardDescription>Posture and form correction alerts.</CardDescription>
                </CardHeader>
                <CardContent>
                   {feedback ? (
                     <Alert variant={feedback.type === 'error' ? 'destructive' : 'default'} className={feedback.type === 'success' ? 'bg-green-50 border-green-200' : ''}>
                        {feedback.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                        <AlertTitle>{feedback.type === 'success' ? 'Good Form!' : 'Correction Needed'}</AlertTitle>
                        <AlertDescription>{feedback.message}</AlertDescription>
                    </Alert>
                   ) : (
                     <p className="text-muted-foreground text-center">Listening for feedback...</p>
                   )}
                </CardContent>
            </Card>
        </div>
      )}

    </div>
  );
}
