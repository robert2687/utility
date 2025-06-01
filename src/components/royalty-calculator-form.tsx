"use client";

import type * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { royaltyRecommendation, type RoyaltyRecommendationOutput } from "@/ai/flows/royalty-recommendation";
import { NftCategory } from "@/types";
import { Loader2, Percent, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const royaltyCalculatorSchema = z.object({
  category: z.string().min(1, "Category is required"), // Using string input as per AI flow
  volume: z.coerce.number().positive("Volume must be a positive number"),
});

type RoyaltyCalculatorFormValues = z.infer<typeof royaltyCalculatorSchema>;

export function RoyaltyCalculatorForm() {
  const [isPending, startTransition] = useTransition();
  const [recommendation, setRecommendation] = useState<RoyaltyRecommendationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<RoyaltyCalculatorFormValues>({
    resolver: zodResolver(royaltyCalculatorSchema),
    defaultValues: {
      category: NftCategory.OTHER,
      volume: 1000,
    },
  });

  function onSubmit(data: RoyaltyCalculatorFormValues) {
    setError(null);
    setRecommendation(null);
    startTransition(async () => {
      try {
        const result = await royaltyRecommendation({
          category: data.category,
          volume: data.volume,
        });
        setRecommendation(result);
      } catch (e) {
        console.error("Error fetching royalty recommendation:", e);
        setError("Failed to get recommendation. Please try again.");
      }
    });
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Percent className="h-8 w-8 text-primary" />
          <CardTitle className="font-headline text-3xl text-primary">NFT Royalty Calculator</CardTitle>
        </div>
        <CardDescription>
          Get AI-powered suggestions for optimal royalty structures for your NFTs.
          This tool helps balance creator incentives and market competitiveness.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>NFT Category</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an NFT category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.values(NftCategory).map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Select the category of your NFT (e.g., Art, Collectible, Game Item).
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="volume"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Previous Sales Volume (in USD)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="E.g., 50000" {...field} />
                  </FormControl>
                  <FormDescription>
                    Estimated total secondary sales volume in similar categories.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isPending} size="lg" className="w-full shadow-md hover:shadow-lg transition-shadow">
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Calculate Royalty
            </Button>
          </form>
        </Form>

        {error && (
          <Alert variant="destructive" className="mt-8">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {recommendation && (
          <Card className="mt-8 bg-secondary/30 shadow-inner">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-accent" />
                Royalty Recommendation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground">Recommended Royalty</h3>
                <p className="text-3xl font-bold text-accent">
                  {recommendation.recommendedRoyalty.toFixed(1)}%
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground">Reasoning</h3>
                <p className="text-foreground/80 whitespace-pre-wrap">{recommendation.reasoning}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
