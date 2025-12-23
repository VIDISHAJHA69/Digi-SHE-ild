'use server';

/**
 * @fileOverview A Genkit flow that provides mental health support resources to cyber abuse victims.
 *
 * - getWellnessSupport - A function that provides wellness and mental health support.
 * - WellnessSupportInput - The input type for the getWellnessSupport function.
 * - WellnessSupportOutput - The return type for the getWellnessSupport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WellnessSupportInputSchema = z.object({
  userFeelings: z
    .string()
    .describe('A user expression of their feelings or situation.'),
});
export type WellnessSupportInput = z.infer<typeof WellnessSupportInputSchema>;

const WellnessSupportOutputSchema = z.object({
  supportiveMessage: z
    .string()
    .describe('An empathetic and supportive message.'),
  copingStrategies: z
    .string()
    .describe('A list of coping strategies and self-care tips.'),
  resourceLinks: z
    .string()
    .describe('Links to professional mental health resources or hotlines.'),
});
export type WellnessSupportOutput = z.infer<typeof WellnessSupportOutputSchema>;

export async function getWellnessSupport(
  input: WellnessSupportInput
): Promise<WellnessSupportOutput> {
  return wellnessSupportFlow(input);
}

const wellnessSupportPrompt = ai.definePrompt({
  name: 'wellnessSupportPrompt',
  input: { schema: WellnessSupportInputSchema },
  output: { schema: WellnessSupportOutputSchema },
  prompt: `You are a trauma-aware AI mental health assistant. A user is seeking support after experiencing online abuse.

  User's input: "{{{userFeelings}}}"

  Respond with:
  1. A kind, validating, and supportive message.
  2. A few actionable coping strategies for managing stress and anxiety.
  3. A list of placeholder links to professional mental health resources and hotlines (e.g., "National Helpline: [Phone Number]", "Online Therapy Service: [Website]").

  Your response must be empathetic and prioritize the user's well-being. This is not therapy, but a supportive resource.
  `,
});

const wellnessSupportFlow = ai.defineFlow(
  {
    name: 'wellnessSupportFlow',
    inputSchema: WellnessSupportInputSchema,
    outputSchema: WellnessSupportOutputSchema,
  },
  async (input) => {
    const { output } = await wellnessSupportPrompt(input);
    return output!;
  }
);
