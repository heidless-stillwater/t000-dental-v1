"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getDentalTips } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Wand2 } from "lucide-react";

const dentalTipsSchema = z.object({
  age: z.coerce.number().min(1, "Age is required.").max(120),
  dentalHealth: z.string().min(10, "Please describe your dental health in at least 10 characters.").max(500),
  dietaryHabits: z.string().min(10, "Please describe your dietary habits in at least 10 characters.").max(500),
  oralHygieneRoutine: z.string().min(10, "Please describe your oral hygiene routine in at least 10 characters.").max(500),
});

type DentalTipsFormValues = z.infer<typeof dentalTipsSchema>;

export default function AiProTips() {
  const [tips, setTips] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<DentalTipsFormValues>({
    resolver: zodResolver(dentalTipsSchema),
    defaultValues: {
      age: undefined,
      dentalHealth: "",
      dietaryHabits: "",
      oralHygieneRoutine: "",
    },
  });

  async function onSubmit(data: DentalTipsFormValues) {
    setIsLoading(true);
    setTips(null);
    setError(null);
    try {
      const result = await getDentalTips(data);
      setTips(result.tips);
    } catch (err) {
      setError("Sorry, we couldn't generate tips at this moment. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-block bg-accent text-accent-foreground p-3 rounded-full">
            <Wand2 className="h-8 w-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">AI-Powered Dental Tips</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get personalized dental care advice from our AI assistant. Just fill in your details below.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Your Dental Profile</CardTitle>
              <CardDescription>This information will help our AI generate the best tips for you.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 35" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="dentalHealth"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Dental Health</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., I have sensitive teeth and occasional gum bleeding." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="dietaryHabits"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Dietary Habits</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., I drink a lot of coffee and enjoy sugary snacks." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="oralHygieneRoutine"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Oral Hygiene Routine</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., I brush twice a day but rarely floss." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Wand2 className="mr-2 h-4 w-4" />
                    )}
                    Generate Tips
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
          <div className="flex items-center justify-center">
            {isLoading && <Loader2 className="h-16 w-16 animate-spin text-primary" />}
            {error && <p className="text-destructive text-center">{error}</p>}
            {tips && (
              <Card className="bg-primary/10 w-full animate-in fade-in-50">
                <CardHeader>
                  <CardTitle>Your Personalized Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none whitespace-pre-wrap">{tips}</div>
                </CardContent>
              </Card>
            )}
            {!isLoading && !tips && !error && (
               <div className="text-center text-muted-foreground">
                  <Wand2 className="mx-auto h-12 w-12 mb-4" />
                  <p>Your tips will appear here.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
