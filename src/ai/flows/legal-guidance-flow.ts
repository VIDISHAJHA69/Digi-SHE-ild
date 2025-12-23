'use server';

/**
 * @fileOverview A Genkit flow that provides in-app legal guidance to victims of cyber abuse.
 *
 * - getLegalGuidance - A function that provides legal info based on an incident report.
 * - LegalGuidanceInput - The input type for the getLegalGuidance function.
 * - LegalGuidanceOutput - The return type for the getLegalGuidance function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LegalGuidanceInputSchema = z.object({
  incidentDetails: z
    .string()
    .describe('A detailed report of the cyber abuse incident.'),
});
export type LegalGuidanceInput = z.infer<typeof LegalGuidanceInputSchema>;

const LegalGuidanceOutputSchema = z.object({
  rights: z
    .string()
    .describe('An explanation of the victim\'s potential legal rights.'),
  actions: z
    .string()
    .describe(
      'Recommended legal and non-legal actions the victim can take.'
    ),
});
export type LegalGuidanceOutput = z.infer<typeof LegalGuidanceOutputSchema>;

export async function getLegalGuidance(
  input: LegalGuidanceInput
): Promise<LegalGuidanceOutput> {
  return legalGuidanceFlow(input);
}

const legalGuidancePrompt = ai.definePrompt({
  name: 'legalGuidancePrompt',
  input: { schema: LegalGuidanceInputSchema },
  output: { schema: LegalGuidanceOutputSchema },
  prompt: `You are an AI assistant providing preliminary legal information for victims of cybercrime. This is not legal advice.

  Based on the following incident report, provide general information about the user's potential rights and suggest a course of action. This can include reporting to authorities, platforms, and seeking support.

  Incident Report:
  "{{{incidentDetails}}}"

  Explain potential rights and recommended actions clearly and empathetically.
  `,
});

const legalGuidanceFlow = ai.defineFlow(
  {
    name: 'legalGuidanceFlow',
    inputSchema: LegalGuidanceInputSchema,
    outputSchema: LegalGuidanceOutputSchema,
  },
  async (input) => {
    const { output } = await legalGuidancePrompt(input);
    return output!;
  }
);
