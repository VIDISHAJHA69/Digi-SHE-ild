'use server';

/**
 * @fileOverview A Genkit flow that provides in-app legal guidance and local help resources to victims of cyber abuse.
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
  localHelp: z
    .string()
    .describe(
      'A list of local help resources including cyber cells, women cyber cells, and support NGOs with placeholder contact numbers and links.'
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
  prompt: `You are an AI assistant providing preliminary legal information and support resources for victims of cybercrime. This is not legal advice.

  Based on the following incident report, provide:
  1.  **Potential Rights**: General information about the user's potential legal rights.
  2.  **Recommended Actions**: A suggested course of action (e.g., reporting to authorities, platforms, seeking support).
  3.  **Local Help Resources**: A list of key local resources. Provide placeholder contact numbers and website links for the following:
      - National Cyber Crime Reporting Portal
      - National Helpline for Women
      - A generic local police station contact.
      - A generic support NGO.

  Incident Report:
  "{{{incidentDetails}}}"

  Explain potential rights and recommended actions clearly and empathetically. Format the local help resources in a clear, easy-to-read list.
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
