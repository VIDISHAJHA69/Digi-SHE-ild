'use server';

/**
 * @fileOverview A Genkit flow that generates a formal complaint draft based on user-provided incident details.
 *
 * - generateComplaint - A function that creates a formal complaint draft.
 * - ComplaintGeneratorInput - The input type for the generateComplaint function.
 * - ComplaintGeneratorOutput - The return type for the generateComplaint function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ComplaintGeneratorInputSchema = z.object({
  platform: z.string().describe('The platform where the incident occurred.'),
  abuseType: z.string().describe('The type of abuse reported.'),
  link: z.string().describe('A link to the content or profile related to the incident.'),
  details: z.string().describe('A detailed description of the incident.'),
  evidenceName: z.string().describe('The name of the evidence file attached, if any.'),
});
export type ComplaintGeneratorInput = z.infer<typeof ComplaintGeneratorInputSchema>;

const ComplaintGeneratorOutputSchema = z.object({
  complaintDraft: z
    .string()
    .describe('A formally structured complaint draft for submission to authorities.'),
});
export type ComplaintGeneratorOutput = z.infer<
  typeof ComplaintGeneratorOutputSchema
>;

export async function generateComplaint(
  input: ComplaintGeneratorInput
): Promise<ComplaintGeneratorOutput> {
  return complaintGeneratorFlow(input);
}

const complaintGeneratorPrompt = ai.definePrompt({
  name: 'complaintGeneratorPrompt',
  input: { schema: ComplaintGeneratorInputSchema },
  output: { schema: ComplaintGeneratorOutputSchema },
  prompt: `You are an expert in drafting formal complaints for cybercrime incidents. Based on the following information, generate a clear, concise, and formal complaint draft that can be submitted to police or a cybercrime cell.

  The complaint should include:
  1. A clear subject line.
  2. A salutation to the relevant authority (e.g., "To The Cyber Crime Investigation Cell").
  3. A detailed narrative of the incident, structured logically.
  4. Mention of the attached evidence.
  5. A concluding statement requesting action.

  Incident Information:
  - Platform: {{{platform}}}
  - Type of Abuse: {{{abuseType}}}
  - Link to Incident: {{{link}}}
  - Details: {{{details}}}
  - Attached Evidence: {{{evidenceName}}}

  Generate the complaint draft.
  `,
});

const complaintGeneratorFlow = ai.defineFlow(
  {
    name: 'complaintGeneratorFlow',
    inputSchema: ComplaintGeneratorInputSchema,
    outputSchema: ComplaintGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await complaintGeneratorPrompt(input);
    return output!;
  }
);
