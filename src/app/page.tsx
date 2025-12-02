
"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AtSign, Lock } from "lucide-react";
import { useAuth, initiateEmailSignIn, initiateEmailSignUp } from "@/firebase";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RainbowSchoolLogo } from "@/components/icons";
import { useUser } from "@/firebase/provider";
import { Auth, signInWithEmailAndPassword } from "firebase/auth";

const defaultEmail = "parent@example.com";
const defaultPassword = "password";

// This function attempts to sign in, and if it fails because the user
// doesn't exist, it creates the user and then signs them in.
async function ensureUserExists(auth: Auth, email: string, password: string) {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error: any) {
    if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
      // If user not found or credential invalid on first load, it's safe to assume
      // we need to create it for this demo.
      try {
        await initiateEmailSignUp(auth, email, password);
      } catch (signUpError) {
        console.error("Failed to create user after initial sign-in failed:", signUpError);
      }
    } else {
        // Don't log "too-many-requests" as it's expected during development hot-reloads.
        if (error.code !== 'auth/too-many-requests') {
             console.error("Error during initial sign-in:", error);
        }
    }
  }
}


export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const [attemptedLogin, setAttemptedLogin] = React.useState(false);

  React.useEffect(() => {
    // This effect ensures the default user exists for the demo.
    // It runs only once.
    if (!auth || attemptedLogin) return;
    
    setAttemptedLogin(true);
    ensureUserExists(auth, defaultEmail, defaultPassword);

  }, [auth, attemptedLogin]);

  React.useEffect(() => {
    // This effect handles redirection based on user state.
    if (!isUserLoading && user) {
      router.push("/dashboard");
    }
  }, [user, isUserLoading, router]);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = e.currentTarget.email.value;
    const password = e.currentTarget.password.value;
    initiateEmailSignIn(auth, email, password);
  };


  if (isUserLoading || user) {
    // While loading or if user is already logged in, show a loading screen
    // to prevent the login form from flashing.
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
            <div className="flex flex-col items-center text-center">
                <RainbowSchoolLogo className="h-24 w-auto animate-pulse" />
                <p className="text-muted-foreground mt-4">Loading...</p>
            </div>
        </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center text-center mb-8">
        <RainbowSchoolLogo className="h-24 w-auto" />
        <h1 className="text-4xl font-bold font-headline mt-4 text-foreground">
          GENIUS' PLANET
        </h1>
        <p className="text-muted-foreground tracking-widest">PLAY LEARN & GROW</p>
      </div>
      <Card className="w-full max-w-sm shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>
            Enter your credentials to access your dashboard.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="parent@example.com"
                  required
                  className="pl-9"
                  defaultValue={defaultEmail}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="password" name="password" type="password" required className="pl-9" defaultValue={defaultPassword} />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-4">
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              Sign In
            </Button>
            <div className="text-center text-sm">
                New to Genius' Planet School?{' '}
                <Link href="/dashboard/registration" className="underline text-accent">
                    Sign up for a new account
                </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
