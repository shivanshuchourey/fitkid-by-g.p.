
"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AtSign, Lock } from "lucide-react";
import { useAuth, initiateEmailSignIn } from "@/firebase";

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

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = e.currentTarget.email.value;
    const password = e.currentTarget.password.value;
    initiateEmailSignIn(auth, email, password);
    // The auth state change will be handled by the onAuthStateChanged
    // listener in the FirebaseProvider, which will then redirect
    // to the dashboard upon successful login.
  };

  React.useEffect(() => {
    if (auth.currentUser) {
      router.push("/dashboard");
    }
  }, [auth.currentUser, router]);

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
                  defaultValue="parent@example.com"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="password" name="password" type="password" required className="pl-9" defaultValue="password" />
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
