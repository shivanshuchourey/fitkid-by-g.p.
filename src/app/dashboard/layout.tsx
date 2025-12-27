
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogOut,
} from "lucide-react";
import {
  DashboardIcon,
  RegistrationIcon,
  LiveStreamIcon,
  RecordingsIcon,
  AINotesIcon,
  HomeworkIcon,
  ChatIcon,
  TuitionIcon,
  VideosIcon,
  ScreenTimeIcon,
  ContentFilterIcon,
  GamesIcon,
  SportsIcon,
  MomentsIcon,
  ArtsIcon,
  MusicIcon,
  BillingIcon,
  PoseCorrectorIcon,
  FitnessScoreIcon,
} from "@/components/premium-icons";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { FitKidzLogo } from "@/components/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/firebase";

const navItems = [
  { href: "/dashboard", icon: DashboardIcon, label: "Dashboard" },
  { href: "/dashboard/registration", icon: RegistrationIcon, label: "Registration" },
  { href: "/dashboard/streaming", icon: LiveStreamIcon, label: "Live Classes" },
  { href: "/dashboard/recordings", icon: RecordingsIcon, label: "Recordings" },
  { href: "/dashboard/notes", icon: AINotesIcon, label: "AI Notes" },
  { href: "/dashboard/homework", icon: HomeworkIcon, label: "Homework" },
  { href: "/dashboard/chat", icon: ChatIcon, label: "Chat" },
  { href: "/dashboard/tuition", icon: TuitionIcon, label: "Tuition" },
  { href: "/dashboard/videos", icon: VideosIcon, label: "Videos" },
  { href: "/dashboard/screentime", icon: ScreenTimeIcon, label: "Screen Time" },
  { href: "/dashboard/content-filter", icon: ContentFilterIcon, label: "Content Filter" },
  { href: "/dashboard/games", icon: GamesIcon, label: "Games" },
  { href: "/dashboard/sports", icon: SportsIcon, label: "Sports" },
  { href: "/dashboard/health-fitness", icon: MomentsIcon, label: "Moments" },
  { href: "/dashboard/fitness-score", icon: FitnessScoreIcon, label: "Fitness Score"},
  { href: "/dashboard/pose-corrector", icon: PoseCorrectorIcon, label: "AI Pose Corrector" },
  { href: "/dashboard/arts", icon: ArtsIcon, label: "Arts" },
  { href: "/dashboard/music", icon: MusicIcon, label: "Music" },
];

const secondaryNavItems = [
  { href: "/dashboard/billing", icon: BillingIcon, label: "Billing" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const auth = useAuth();

  const handleLogout = () => {
    if (auth) {
      auth.signOut();
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2 overflow-hidden">
            <FitKidzLogo className="w-10 h-10 shrink-0" />
            <div className="flex flex-col whitespace-nowrap group-data-[state=collapsed]:w-0 group-data-[state=collapsed]:opacity-0 transition-all duration-300">
                <span className="text-lg font-semibold">FITKIDZ</span>
                <span className="text-[0.6rem] text-sidebar-foreground/70 tracking-wider uppercase">Play Hard, Shine Bright!</span>
            </div>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href) && (item.href === "/dashboard" ? pathname === "/dashboard" : true)}
                  tooltip={{ children: item.label }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
          <SidebarSeparator />
          <SidebarMenu>
             {secondaryNavItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href) && item.href !== "/dashboard"}
                  tooltip={{ children: item.label }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-3">
             <Avatar>
                <AvatarImage src="https://placehold.co/40x40.png" alt="@parent" data-ai-hint="person woman" />
                <AvatarFallback>J</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-sm">
                <span className="font-semibold">Jane Doe</span>
                <span className="text-muted-foreground">Parent</span>
              </div>
          </div>
          <Button variant="outline" size="sm" className="w-full justify-start gap-2" onClick={handleLogout}>
            <LogOut size={16} />
            <span>Logout</span>
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 md:p-6 lg:p-8">
          <header className="flex items-center justify-between md:hidden mb-4">
             <Link href="/dashboard" className="flex items-center gap-2">
                <FitKidzLogo className="w-8 h-8 text-primary" />
                <div>
                  <span className="text-md font-semibold">FITKIDZ</span>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider -mt-0.5">Play Hard, Shine Bright!</p>
                </div>
              </Link>
              <SidebarTrigger />
          </header>
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
