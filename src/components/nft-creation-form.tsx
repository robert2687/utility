"use client";

import type * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NftCategory } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud, Palette } from "lucide-react";

const nftCreationSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(50, "Name must be at most 50 characters"),
  description: z.string().min(10, "Description must be at least 10 characters").max(500, "Description must be at most 500 characters"),
  category: z.nativeEnum(NftCategory),
  imageUrl: z.string().url("Please enter a valid image URL"),
  supply: z.coerce.number().int().min(1, "Supply must be at least 1").optional(),
  royaltyPercentage: z.coerce.number().min(0, "Royalty cannot be negative").max(25, "Royalty cannot exceed 25%").optional(),
});

type NftCreationFormValues = z.infer<typeof nftCreationSchema>;

export function NftCreationForm() {
  const { toast } = useToast();
  const form = useForm<NftCreationFormValues>({
    resolver: zodResolver(nftCreationSchema),
    defaultValues: {
      name: "",
      description: "",
      category: NftCategory.OTHER,
      imageUrl: "",
      supply: 1,
      royaltyPercentage: 5,
    },
  });

  function onSubmit(data: NftCreationFormValues) {
    // In a real app, this would call a backend service to mint the NFT.
    console.log("NFT Creation Data:", data);
    toast({
      title: "NFT Submitted!",
      description: `Your NFT "${data.name}" has been submitted for creation. (This is a demo, no actual minting occurs).`,
      variant: "default",
    });
    form.reset();
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Palette className="h-8 w-8 text-primary" />
          <CardTitle className="font-headline text-3xl text-primary">Mint Your Utility NFT</CardTitle>
        </div>
        <CardDescription>
          Fill in the details below to create your unique utility NFT. Provide clear and concise information.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>NFT Name</FormLabel>
                  <FormControl>
                    <Input placeholder="E.g., Exclusive Concert Ticket" {...field} />
                  </FormControl>
                  <FormDescription>The public name of your NFT.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Detailed description of what this NFT represents and its utility."
                      className="resize-none"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>Explain the value and benefits of owning this NFT.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.values(NftCategory).map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription>Choose the category that best fits your NFT's utility.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-2">
                       <UploadCloud className="h-5 w-5 text-muted-foreground" />
                      <Input placeholder="https://example.com/your-nft-image.png" {...field} />
                    </div>
                  </FormControl>
                  <FormDescription>Link to the visual representation of your NFT.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="supply"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Supply (Optional)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="1" {...field} />
                    </FormControl>
                    <FormDescription>Total number of these NFTs that can be minted.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="royaltyPercentage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Royalty Percentage (Optional)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" placeholder="5" {...field} />
                    </FormControl>
                    <FormDescription>Percentage you'll earn on secondary sales (0-25%).</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" size="lg" className="w-full shadow-md hover:shadow-lg transition-shadow">
              Create NFT
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
