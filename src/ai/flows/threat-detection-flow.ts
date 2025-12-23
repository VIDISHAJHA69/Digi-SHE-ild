'use server';

/**
 * @fileOverview Implements a Genkit flow for real-time threat detection using AI/NLP.
 *
 * - detectThreats - Analyzes content to identify harmful language, harassment, and attacks.
 * - ThreatDetectionInput - The input type for the detectThreats function.
 * - ThreatDetectionOutput - The return type for the detectThreats function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ThreatDetectionInputSchema = z.object({
  content: z
    .string()
    .describe('Text content to be analyzed for potential threats.'),
});
export type ThreatDetectionInput = z.infer<typeof ThreatDetectionInputSchema>;

const ThreatSchema = z.object({
  threatType: z
    .string()
    .describe(
      'The type of threat detected (e.g., Harassment, Hate Speech, Threat, Impersonation).'
    ),
  riskLevel: z
    .string()
    .describe('The risk level of the threat (Low, Medium, High).'),
  details: z.string().describe('A brief explanation of the detected threat.'),
});

const ThreatDetectionOutputSchema = z.object({
  threats: z
    .array(ThreatSchema)
    .describe('A list of threats identified in the content.'),
});
export type ThreatDetectionOutput = z.infer<typeof ThreatDetectionOutputSchema>;

export async function detectThreats(
  input: ThreatDetectionInput
): Promise<ThreatDetectionOutput> {
  return threatDetectionFlow(input);
}

const threatDetectionPrompt = ai.definePrompt({
  name: 'threatDetectionPrompt',
  input: { schema: ThreatDetectionInputSchema },
  output: { schema: ThreatDetectionOutputSchema },
  prompt: `You are an AI expert in detecting online abuse. Analyze the following content for threats like harmful language, harassment, impersonation, and coordinated attacks.

  Content to analyze:
  "{{{content}}}"

  For each distinct threat you identify, classify its type and risk level (Low, Medium, High). Provide a brief detail for each. If no threats are found, return an empty array.
  `,
});

const threatDetectionFlow = ai.defineFlow(
  {
    name: 'threatDetectionFlow',
    inputSchema: ThreatDetectionInputSchema,
    outputSchema: ThreatDetectionOutputSchema,
  },
  async (input) => {
    const { output } = await threatDetectionPrompt(input);
    return output!;
  }
);
