
"use client";

import Image from "next/image";
import { Trophy, PlayCircle, Star, Target, ChevronDown, Zap, BarChart } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


const allSports = [
    "All Sports", "Soccer", "Basketball", "Cricket", "Field Hockey", "Volleyball", "Baseball", "American Football", "Rugby", "Ice Hockey", "Handball", "Lacrosse", "Netball", "Polo", "Swimming", "Diving", "Water Polo", "Artistic Swimming", "Sailing", "Surfing", "Ice Skating", "Skiing", "Snowboarding", "Curling", "Boxing", "Judo", "Taekwondo", "Fencing", "Wrestling", "Karate", "MMA", "Tennis", "Badminton", "Table Tennis", "Squash", "Cycling", "Gymnastics", "Equestrian", "Archery", "Shooting", "Golf", "Weightlifting", "Chess", "Rock Climbing", "Triathlon", "Billiards", "Bowling", "Disc Golf", "Kabaddi", "Kho Kho", "Sepak Takraw", "Korfball", "Roller Skating", "Skateboarding", "Cheerleading", "Dance", "eSports", "Parkour", "Ultimate Frisbee",
    "Aikido", "Alpine Skiing", "Arm Wrestling", "Australian Rules Football", "Auto Racing", "Bandy", "Bare-knuckle boxing", "Biathlon", "Bobsleigh", "Bodybuilding", "Bossaball", "Boules", "Bridge", "Canoeing", "Capoeira", "Competitive Eating", "Cornhole", "Cross-country Skiing", "Darts", "Dodgeball", "Dragon Boat Racing", "Drone Racing", "Endurance Racing (Motorsport)", "Figure Skating", "Fishing", "Flag Football", "Floorball", "Foosball", "Freestyle Skiing", "Futsal", "Gaelic Football", "Grappling", "Hang Gliding", "Horse Racing", "Hurling", "Hydroplane Racing", "Indoor Cricket", "Indoor Soccer", "Inline Hockey", "Jai Alai", "Jet Ski Racing", "Jiu-Jitsu", "Kart Racing", "Kickball", "Kickboxing", "Kite Surfing", "Laser Tag", "Luge", "Marathon", "Modern Pentathlon", "Monster Truck Racing", "Motocross", "Motorcycle Racing", "Mountaineering", "Muay Thai", "Obstacle Course Racing", "Orienteering", "Paintball", "Paragliding", "Pétanque", "Pickleball", "Pigeon Racing", "Powerlifting", "Quidditch", "Racquetball", "Rallying (Motorsport)", "Rodeo", "Roller Derby", "Rowing", "Sambo", "Sandboarding", "Savate", "Shinty", "Shuffleboard", "Skeleton", "Ski Jumping", "Skimboarding", "Skydiving", "Snocross", "Snowmobile Racing", "Softball", "Speed Skating", "Sport Climbing", "Sport Fishing", "Stock Car Racing", "Strongman", "Sumo Wrestling", "Supermoto", "Tag", "Tchoukball", "Telemark Skiing", "Tent Pegging", "Tough Mudder", "Track Cycling", "Tug-of-War", "Wakeboarding", "Walking", "Wheelchair Basketball", "Wheelchair Rugby", "Windsurfing", "Woodchopping", "Yoga",
    "Abseiling", "Adventure Racing", "Aerobatics", "Air Hockey", "Airsoft", "Angling", "Aquajogging", "Aquathlon", "Backgammon", "Ball Hockey", "Ballooning", "Banger Racing", "Barrel Racing", "Beach Volleyball", "Beagling", "Biathle", "Biribol", "BMX", "Boardercross", "Bocce", "Boccia", "Bodyboarding", "Boomerang", "Bouldering", "Bull Riding", "Camel Racing", "Canyoning", "Casting", "Checkers", "Clay Pigeon Shooting", "Combined Driving", "Competitive Dancing", "Criterium", "Croquet", "Cross-country Equestrian", "Cross-country Running", "Cyclo-cross", "Dancesport", "Demo Derby", "Dog Sledding", "Downhill Mountain Biking", "Drag Racing", "Dressage", "Duathlon", "Enduro", "Equestrian Vaulting", "Eventing", "Fast-pitch Softball", "Fell Running", "Field Archery", "Finnish Skittles", "Fistball", "Five-pin bowling", "Fly Fishing", "Formula One", "Freediving", "Gateball", "Giants Live", "Gliding", "Go", "Go-Karting", "Grasstrack", "Greco-Roman Wrestling", "Gridiron Football", "Gunspinning", "Hardcourt Bike Polo", "Highland Games", "Hillclimbing", "Horseball", "Horseshoe Pitching", "Hot Air Ballooning", "Hunting", "Ice Climbing", "Ice Cross Downhill", "Ice Speedway", "Ice Yachting", "Indoor Archery", "Indoor Netball", "Intercrosse", "Jukskei", "Jousting", "Jujutsu", "Kendo", "Kettlebell Sport", "Kin-Ball", "Kitesurfing", "Knife Throwing", "Kronum", "Krav Maga", "Lawn Bowls", "Lethwei", "Logrolling", "Longboarding", "Mahjong", "Malla-yuddha", "Mas-Wrestling", "Mega Ramp", "Minigolf", "Mixed Martial Arts", "Mountain Unicycling", "Newcomb Ball", "Nine-pin bowling", "Noodling", "Nordic Combined", "Novuss", "Off-road Racing", "Paddleboarding", "Padel", "Pankration", "Parachuting", "Parakiting", "Paramotoring", "Pesapallo", "Pitch and Putt", "Polocrosse", "Powerboat Racing", "Practical Shooting", "Prizefighting", "Pro Wrestling", "Pump-track Racing", "Race Walking", "Rafting", "Reining", "Ringette", "Rinkball", "Road Racing", "Rock-It-Ball", "Rollball", "Rounders", "Rowing (College)", "Russian Pyramid", "SCA Armored Combat", "Schwingen", "Scootering", "Sculling", "Sea Kayaking", "Shogi", "Shotokan", "Show Jumping", "Six-Man Football", "Skate-skiing", "Skating", "Skeet Shooting", "Skiboarding", "Skibobbing", "Skijoring", "Slopestyle", "Slot Car Racing", "Snooker", "Snowkiting", "Speed-ball", "Speedcubing", "Speedway", "Spongee", "Sport stacking", "Sports Acrobatics", "Springboard Diving", "Steeplechase", "Stool Ball", "Street Hockey", "Street luge", "Synchronized Skating", "Table Football", "Tetherball", "Throwball", "Thundercat Racing", "Tobogganing", "Torball", "Touring Car Racing", "Tower Running", "Trail Running", "Trapeze", "Truck Racing", "Tunnelling", "Unicycling", "Vajra-mushti", "Valtiching", "Varpa", "Vertical Wind Tunnel", "Vigoro", "Voltige", "Waboba", "Wake-skating", "Wallball", "Washer Pitching", "Welly Wanging", "Wheelchair Curling", "Wheelchair DanceSport", "Wheelchair Fencing", "Wheelchair Racing", "Wheelchair Tennis", "Whitewater Rafting", "Wiffleball", "Winter Guard", "Wire-fu", "Wushu", "Xare", "Xiangqi", "Yak Polo", "Yotsudama", "Zorbing", "Zui Quan"
];

const videoLessons = [
  { sport: "Cricket", title: "Mastering the Cover Drive", image: "https://picsum.photos/seed/cricket/600/400", aiHint: "cricket batting" },
  { sport: "Soccer", title: "Perfecting Your Free Kick", image: "https://picsum.photos/seed/football/600/400", aiHint: "soccer ball" },
  { sport: "American Football", title: "Quarterback Passing Drills", image: "https://picsum.photos/seed/american-football/600/400", aiHint: "quarterback throwing" },
  { sport: "Swimming", title: "Freestyle Breathing Technique", image: "https://picsum.photos/seed/swimming/600/400", aiHint: "swimming lane" },
  { sport: "Yoga", title: "Beginner's Sun Salutation", image: "https://picsum.photos/seed/yoga/600/400", aiHint: "yoga pose" },
  { sport: "Badminton", title: "Advanced Smash Techniques", image: "https://picsum.photos/seed/badminton/600/400", aiHint: "badminton racket" },
  { sport: "Basketball", title: "Mastering the Jump Shot", image: "https://picsum.photos/seed/basketball-shot/600/400", aiHint: "basketball player" },
  { sport: "Karate", title: "Basic Karate Stances", image: "https://picsum.photos/seed/karate/600/400", aiHint: "karate pose" },
  { sport: "Tennis", title: "Improving Your Serve", image: "https://picsum.photos/seed/tennis-serve/600/400", aiHint: "tennis player serving" },
  { sport: "Table Tennis", title: "Mastering the Forehand Topspin", image: "https://picsum.photos/seed/table-tennis/600/400", aiHint: "table tennis" },
  { sport: "Gymnastics", title: "Perfecting the Handstand", image: "https://picsum.photos/seed/handstand/600/400", aiHint: "gymnast handstand" },
  { sport: "Archery", title: "Proper Aiming Techniques", image: "https://picsum.photos/seed/archery-target/600/400", aiHint: "archery" },
];

const leaderboard = [
    { name: "Alex D.", points: 2450, avatar: "https://placehold.co/40x40.png", aiHint: "person boy" },
    { name: "Priya S.", points: 2300, avatar: "https://placehold.co/40x40.png", aiHint: "person girl" },
    { name: "Tom H.", points: 2150, avatar: "https://placehold.co/40x40.png", aiHint: "person boy" },
]

const academies = [
  {
    name: "Elite Soccer Academy",
    specialty: "Professional soccer training for all ages.",
    image: "https://picsum.photos/seed/soccer/600/400",
    aiHint: "soccer field",
    sport: "Soccer"
  },
  {
    name: "Hoops Dynasty Basketball",
    specialty: "Dribbling, shooting, and team play skills.",
    image: "https://picsum.photos/seed/basketball/600/400",
    aiHint: "basketball court",
    sport: "Basketball"
  },
  {
    name: "Grand Slam Tennis Club",
    specialty: "From beginners to advanced tennis players.",
    image: "https://picsum.photos/seed/tennis/600/400",
    aiHint: "tennis court",
    sport: "Tennis"
  },
  {
    name: "Aqua Warriors Swim School",
    specialty: "Competitive swimming and water safety.",
    image: "https://picsum.photos/seed/swimming-pool/600/400",
    aiHint: "swimming pool",
    sport: "Swimming"
  },
  {
    name: "Flip & Fly Gymnastics",
    specialty: "Artistic and rhythmic gymnastics programs.",
    image: "https://picsum.photos/seed/gymnastics/600/400",
    aiHint: "gymnast balance",
    sport: "Gymnastics"
  },
  {
    name: "Speedsters Track Club",
    specialty: "Sprinting, long distance, and field events.",
    image: "https://picsum.photos/seed/track/600/400",
    aiHint: "running track",
    sport: "Athletics"
  },
  {
    name: "Cricket Champions Academy",
    specialty: "Batting, bowling, and fielding masterclass.",
    image: "https://picsum.photos/seed/cricket-pitch/600/400",
    aiHint: "cricket game",
    sport: "Cricket"
  },
   {
    name: "Gridiron Giants Football",
    specialty: "Learn the fundamentals of American Football.",
    image: "https://picsum.photos/seed/american-football-field/600/400",
    aiHint: "american football stadium",
    sport: "American Football",
  },
  {
    name: "Shuttle Masters Badminton",
    specialty: "Learn smashes, drops, and net play.",
    image: "https://picsum.photos/seed/badminton-court/600/400",
    aiHint: "badminton court",
    sport: "Badminton"
  },
  {
    name: "Dragon Dojo Martial Arts",
    specialty: "Discipline and skill in Karate & Taekwondo.",
    image: "https://picsum.photos/seed/dojo/600/400",
    aiHint: "martial arts dojo",
    sport: "Karate"
  },
   {
    name: "Spike Zone Volleyball",
    specialty: "Serving, setting, and spiking clinics.",
    image: "https://picsum.photos/seed/volleyball/600/400",
    aiHint: "volleyball net",
    sport: "Volleyball"
  },
  {
    name: "Home Run Baseball Club",
    specialty: "Pitching, hitting, and fielding fundamentals.",
    image: "https://picsum.photos/seed/baseball/600/400",
    aiHint: "baseball diamond",
    sport: "Baseball"
  },
  {
    name: "Cue Masters Billiards",
    specialty: "Learn pool, snooker, and carrom.",
    image: "https://picsum.photos/seed/billiards/600/400",
    aiHint: "billiards table",
    sport: "Billiards",
  },
  {
    name: "Strike City Bowling",
    specialty: "Perfect your bowling technique.",
    image: "https://picsum.photos/seed/bowling-alley/600/400",
    aiHint: "bowling alley",
    sport: "Bowling",
  },
  {
    name: "Disc Dynasty",
    specialty: "Master the art of disc golf.",
    image: "https://picsum.photos/seed/disc-golf/600/400",
    aiHint: "disc golf basket",
    sport: "Disc Golf",
  },
  {
    name: "Kabaddi Kings",
    specialty: "Traditional Indian contact sport.",
    image: "https://picsum.photos/seed/kabaddi/600/400",
    aiHint: "kabaddi match",
    sport: "Kabaddi",
  },
  {
    name: "Kho Kho Champions",
    specialty: "Master the traditional Indian sport of Kho Kho.",
    image: "https://picsum.photos/seed/kho-kho/600/400",
    aiHint: "kho kho game",
    sport: "Kho Kho",
  },
  {
    name: "Korfball United",
    specialty: "Learn the unique mixed-gender sport of Korfball.",
    image: "https://picsum.photos/seed/korfball/600/400",
    aiHint: "korfball game",
    sport: "Korfball",
  },
  {
    name: "Skate Nation",
    specialty: "Skateboarding and roller skating lessons.",
    image: "https://picsum.photos/seed/skatepark/600/400",
    aiHint: "skate park",
    sport: "Skateboarding",
  },
  {
    name: "Wave Riders Surfing",
    specialty: "Learn to surf with the best.",
    image: "https://picsum.photos/seed/surfing-wave/600/400",
    aiHint: "surfer wave",
    sport: "Surfing",
  },
  {
    name: "Rugby Titans",
    specialty: "Learn to play Rugby Union and League.",
    image: "https://picsum.photos/seed/rugby-game/600/400",
    aiHint: "rugby players",
    sport: "Rugby",
  },
  {
    name: "Spirit Cheerleading",
    specialty: "Tumbling, stunting, and dance routines.",
    image: "https://picsum.photos/seed/cheerleader/600/400",
    aiHint: "cheerleader pom",
    sport: "Cheerleading",
  },
  {
    name: "Flow Freerunning",
    specialty: "Learn the art of Parkour and Freerunning.",
    image: "https://picsum.photos/seed/parkour/600/400",
    aiHint: "parkour jump",
    sport: "Parkour",
  },
  {
    name: "eSports Legends Arena",
    specialty: "Professional coaching for competitive gaming.",
    image: "https://picsum.photos/seed/esports/600/400",
    aiHint: "gaming setup",
    sport: "eSports",
  },
];


export default function SportsPage() {
  const [selectedSport, setSelectedSport] = useState("All Sports");

  const filteredLessons = videoLessons.filter(lesson => 
    selectedSport === 'All Sports' || lesson.sport === selectedSport
  );

  const filteredAcademies = academies.filter(academy =>
    selectedSport === 'All Sports' || academy.sport === selectedSport
  );


  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Trophy className="h-8 w-8 text-primary" />
            Sports Dashboard
          </h1>
          <p className="text-muted-foreground">
            Your child's gateway to athletic excellence.
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full sm:w-48">
              {selectedSport}
              <ChevronDown className="ml-auto h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 max-h-96 overflow-y-auto">
            <DropdownMenuLabel>Select a Sport</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={selectedSport} onValueChange={setSelectedSport}>
              {allSports.map(sport => (
                <DropdownMenuRadioItem key={sport} value={sport}>{sport}</DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            <Card className="bg-gradient-to-tr from-accent/80 to-accent">
                <CardHeader>
                    <CardTitle className="text-accent-foreground">Weekly Challenge</CardTitle>
                    <CardDescription className="text-accent-foreground/80">Complete 100 skips in under 2 minutes!</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                    <div className="text-accent-foreground">
                        <p className="text-sm">Reward</p>
                        <p className="text-lg font-bold flex items-center gap-1"><Star className="h-5 w-5 text-yellow-300"/> 500 Points</p>
                    </div>
                    <Button variant="secondary" className="bg-accent-foreground text-accent hover:bg-accent-foreground/90">
                        <Zap className="mr-2 h-4 w-4"/>
                        Start Challenge
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Video Lessons</CardTitle>
                    <CardDescription>Beginner to advanced tutorials by experts.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredLessons.length > 0 ? filteredLessons.map(lesson => (
                        <div key={lesson.title} className="relative group overflow-hidden rounded-lg">
                             <Image
                                src={lesson.image}
                                alt={lesson.title}
                                width={600}
                                height={400}
                                className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                data-ai-hint={lesson.aiHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
                                <Badge className="w-fit mb-2">{lesson.sport}</Badge>
                                <h3 className="font-semibold text-white text-lg">{lesson.title}</h3>
                                <Link href="/dashboard/streaming" passHref>
                                  <Button variant="secondary" size="sm" className="mt-2 w-fit">
                                      <PlayCircle className="mr-2 h-4 w-4"/> Watch Now
                                  </Button>
                                </Link>
                            </div>
                        </div>
                    )) : (
                      <p className="text-muted-foreground col-span-full text-center py-8">No video lessons available for {selectedSport}.</p>
                    )}
                </CardContent>
            </Card>

            <Card className="border-primary/50 border-2">
                 <CardHeader className="text-center">
                    <div className="w-fit mx-auto bg-primary/10 p-3 rounded-full mb-2">
                        <Target className="h-8 w-8 text-primary"/>
                    </div>
                    <CardTitle>AI Pose Detection</CardTitle>
                    <CardDescription>Get real-time feedback on your form and posture. Correct your batting stance, yoga poses, and more!</CardDescription>
                 </CardHeader>
                 <CardFooter>
                    <Button variant="outline" className="w-full" disabled>
                        Coming Soon
                    </Button>
                 </CardFooter>
            </Card>

        </div>
        <div className="space-y-8">
             <Card>
                <CardHeader>
                    <CardTitle>Your Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="text-center">
                        <p className="text-4xl font-bold">12,500</p>
                        <p className="text-muted-foreground">Total Points</p>
                    </div>
                    <div>
                        <div className="flex justify-between mb-1">
                            <p className="font-medium">Level 5</p>
                            <p className="text-muted-foreground">500/1000 to Level 6</p>
                        </div>
                        <Progress value={50}/>
                    </div>
                    <div className="flex justify-around pt-2">
                        <div className="text-center"><Badge variant="secondary" className="text-lg">🥉x5</Badge><p className="text-xs mt-1">Bronze</p></div>
                        <div className="text-center"><Badge variant="secondary" className="text-lg">🥈x2</Badge><p className="text-xs mt-1">Silver</p></div>
                        <div className="text-center"><Badge variant="secondary" className="text-lg">🥇x1</Badge><p className="text-xs mt-1">Gold</p></div>
                    </div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BarChart/>Leaderboard</CardTitle>
                    <CardDescription>Weekly top performers</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {leaderboard.map((player, index) => (
                        <div key={player.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <span className="font-bold w-4">{index + 1}</span>
                                <Avatar className="h-9 w-9">
                                    <AvatarImage src={player.avatar} alt={player.name} data-ai-hint={player.aiHint} />
                                    <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{player.name}</p>
                                    <p className="text-sm text-muted-foreground">{player.points} pts</p>
                                </div>
                            </div>
                            {index === 0 && <Trophy className="h-5 w-5 text-yellow-500"/>}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
       <Card>
          <CardHeader>
            <CardTitle>Browse Academies & Live Classes</CardTitle>
            <CardDescription>Find certified coaches and professional training programs.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAcademies.length > 0 ? filteredAcademies.map((academy) => (
              <Card key={academy.name} className="flex flex-col overflow-hidden">
                <Image
                  src={academy.image}
                  alt={academy.name}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                  data-ai-hint={academy.aiHint}
                />
                <CardHeader>
                  <CardTitle>{academy.name}</CardTitle>
                  <CardDescription>{academy.specialty}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end">
                  <Button>View Details & Book Class</Button>
                </CardContent>
              </Card>
            )) : (
              <p className="text-muted-foreground col-span-full text-center py-8">No academies available for {selectedSport}.</p>
            )}
          </CardContent>
        </Card>
    </div>
  );
}
