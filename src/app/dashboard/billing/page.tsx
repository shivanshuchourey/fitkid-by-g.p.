
"use client";

import { CheckCircle, Star } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const subscriptionPlans = [
  {
    name: "Monthly Plan",
    price: "$15",
    period: "/month",
    features: [
      "Live Classroom Streaming",
      "AI Study Notes",
      "Class Recordings Archive",
      "Parent-Teacher Chat",
      "Full Health & Fitness Tracking",
    ],
    isPrimary: false,
  },
  {
    name: "Yearly Plan",
    price: "$150",
    period: "/year",
    features: [
      "All Monthly Plan features",
      "Access to All Sports Academies",
      "Advanced Content Filtering",
      "Priority Support",
      "Unlock All Educational Games",
    ],
    isPrimary: true,
  },
];

export default function BillingPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Manage Subscription</h1>
        <p className="text-muted-foreground">
          Choose the plan that's right for your family.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {subscriptionPlans.map((plan) => (
          <Card
            key={plan.name}
            className={plan.isPrimary ? "border-primary border-2 shadow-lg" : ""}
          >
            <CardHeader className="relative">
              <CardTitle>{plan.name}</CardTitle>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              {plan.isPrimary && (
                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                  Best Value
                </Badge>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-semibold">What's included:</p>
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className={`w-full ${
                  plan.isPrimary
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : ""
                }`}
              >
                {plan.isPrimary ? <Star className="mr-2 h-4 w-4" /> : null}
                Subscribe Now
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
       <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <h4 className="font-semibold">How do I cancel my subscription?</h4>
                <p className="text-muted-foreground">You can cancel your subscription at any time from this page. Your access will continue until the end of the current billing period.</p>
            </div>
             <div>
                <h4 className="font-semibold">Can I switch between plans?</h4>
                <p className="text-muted-foreground">Yes, you can upgrade or downgrade your plan. The changes and new billing rate will apply from the next billing cycle.</p>
            </div>
        </CardContent>
       </Card>
    </div>
  );
}
