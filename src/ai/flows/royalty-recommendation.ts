'use server';

/**
 * @fileOverview A royalty recommendation AI agent.
 *
 * - royaltyRecommendation - A function that handles the royalty recommendation process.
 * - RoyaltyRecommendationInput - The input type for the royaltyRecommendation function.
 * - RoyaltyRecommendationOutput - The return type for the royaltyRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoyaltyRecommendationInputSchema = z.object({
  category: z.string().describe('The category of the NFT.'),
  volume: z.number().describe('The volume of previous secondary sales in similar categories.'),
});
export type RoyaltyRecommendationInput = z.infer<typeof RoyaltyRecommendationInputSchema>;

const RoyaltyRecommendationOutputSchema = z.object({
  recommendedRoyalty: z
    .number()
    .describe(
      'The recommended royalty percentage for the NFT, balancing creator incentives and market competitiveness.'
    ),
  reasoning: z.string().describe('The reasoning behind the recommended royalty percentage.'),
});
export type RoyaltyRecommendationOutput = z.infer<typeof RoyaltyRecommendationOutputSchema>;

export async function royaltyRecommendation(input: RoyaltyRecommendationInput): Promise<RoyaltyRecommendationOutput> {
  return royaltyRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'royaltyRecommendationPrompt',
  input: {schema: RoyaltyRecommendationInputSchema},
  output: {schema: RoyaltyRecommendationOutputSchema},
  prompt: `You are an expert in NFT royalty structures. Given the category of the NFT and the volume of previous secondary sales in similar categories, you will recommend an optimal royalty percentage for the NFT, balancing creator incentives and market competitiveness. You will also provide a reasoning for your recommendation.

Category: {{{category}}}
Volume of previous secondary sales: {{{volume}}}

Respond using the following format:
{
  "recommendedRoyalty": "<recommended royalty percentage>",
  "reasoning": "<reasoning for the recommendation>"
}
`,
});

const royaltyRecommendationFlow = ai.defineFlow(
  {
    name: 'royaltyRecommendationFlow',
    inputSchema: RoyaltyRecommendationInputSchema,
    outputSchema: RoyaltyRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
