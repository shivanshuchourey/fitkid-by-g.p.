import { BookOpen, BrainCircuit, SpellCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";

const games = [
    { title: "Math Safari", icon: BrainCircuit, color: "bg-blue-400", hover: "hover:bg-blue-500" },
    { title: "Word Jungle", icon: SpellCheck, color: "bg-green-400", hover: "hover:bg-green-500" },
    { title: "Story Time", icon: BookOpen, color: "bg-purple-400", hover: "hover:bg-purple-500" },
];

const LionMascot = () => (
    <svg viewBox="0 0 200 200" className="w-full h-auto">
        <defs>
            <radialGradient id="lion-gradient" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#FFD54F" />
                <stop offset="100%" stopColor="#FFB300" />
            </radialGradient>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                <feOffset dx="2" dy="4" result="offsetblur" />
                <feComponentTransfer>
                    <feFuncA type="linear" slope="0.5" />
                </feComponentTransfer>
                <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>

        <g filter="url(#shadow)">
            {/* Mane */}
            <path d="M100 10 C 50 10, 10 50, 10 100 C 10 150, 50 190, 100 190 C 150 190, 190 150, 190 100 C 190 50, 150 10, 100 10 Z" fill="#F57C00" />
            
            {/* Face */}
            <circle cx="100" cy="100" r="70" fill="url(#lion-gradient)" stroke="#E65100" strokeWidth="4"/>
            
            {/* Eyes */}
            <circle cx="75" cy="85" r="10" fill="white" />
            <circle cx="75" cy="85" r="5" fill="#212121" />
            <circle cx="125" cy="85" r="10" fill="white" />
            <circle cx="125" cy="85" r="5" fill="#212121" />

            {/* Nose */}
            <path d="M 90 110 C 90 100, 110 100, 110 110 C 115 125, 85 125, 90 110 Z" fill="#8D6E63"/>

            {/* Mouth */}
            <path d="M100 120 Q 100 130, 90 135" stroke="#E65100" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M100 120 Q 100 130, 110 135" stroke="#E65100" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
    </svg>
)

export default function GamesPage() {
  return (
    <div className="flex flex-col items-center gap-8 p-4 md:p-8 text-center bg-background rounded-3xl border-4 border-foreground/20 shadow-2xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
        <div className="w-48 md:w-64">
           <LionMascot />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight" style={{ color: 'hsl(var(--accent-foreground))' }}>
            Let's Play & Learn!
        </h1>

        <Card className="w-full max-w-2xl bg-white/60 backdrop-blur-sm border-4 border-foreground/20">
            <CardHeader>
                <CardTitle className="text-2xl font-bold tracking-tight text-center" style={{ color: 'hsl(var(--accent-foreground))' }}>Your Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between font-bold text-lg">
                    <span style={{ color: 'hsl(var(--primary))' }}>Level 5</span>
                    <span className="flex items-center gap-2 text-yellow-500"><Star /> 1250 Points</span>
                </div>
                <Progress value={60} className="h-6 border-2 border-foreground/20" />
                <p className="text-sm text-center text-muted-foreground font-semibold">You're doing great! Keep going!</p>
            </CardContent>
        </Card>

      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-3 gap-6">
          {games.map((game) => (
            <Button key={game.title} className={`h-28 md:h-32 text-2xl font-bold rounded-2xl border-b-8 border-black/20 text-white shadow-lg transition-transform transform hover:-translate-y-1 ${game.color} ${game.hover}`}>
                <game.icon className="h-10 w-10 mr-4" />
                {game.title}
            </Button>
          ))}
      </div>
    </div>
  );
}
