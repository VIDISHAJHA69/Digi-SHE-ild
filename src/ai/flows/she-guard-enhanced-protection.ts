'use server';

/**
 * @fileOverview Implements the She-Guard enhanced protection feature for female and underage users.
 *
 * - sheGuardEnhancedProtection - A function that determines if enhanced protection is needed and activates it.
 * - SheGuardEnhancedProtectionInput - The input type for the sheGuardEnhancedProtection function.
 * - SheGuardEnhancedProtectionOutput - The return type for the sheGuardEnhancedProtection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SheGuardEnhancedProtectionInputSchema = z.object({
  userDescription: z
    .string()
    .describe("A description of the user's online activity and potential vulnerabilities."),
  recentMessages: z.array(z.string()).describe('A list of the user recent messages.'),
  isFemale: z.boolean().describe('Whether the user is female or not.'),
  isUnderage: z.boolean().describe('Whether the user is underage or not.'),
});
export type SheGuardEnhancedProtectionInput = z.infer<
  typeof SheGuardEnhancedProtectionInputSchema
>;

const SheGuardEnhancedProtectionOutputSchema = z.object({
  enhancedProtectionNeeded: z
    .boolean()
    .describe(
      'Whether enhanced protection mechanisms should be activated for the user.'
    ),
  reason: z.string().describe('The reason for recommending enhanced protection.'),
});
export type SheGuardEnhancedProtectionOutput = z.infer<
  typeof SheGuardEnhancedProtectionOutputSchema
>;

export async function sheGuardEnhancedProtection(
  input: SheGuardEnhancedProtectionInput
): Promise<SheGuardEnhancedProtectionOutput> {
  return sheGuardEnhancedProtectionFlow(input);
}

const sheGuardPrompt = ai.definePrompt({
  name: 'sheGuardPrompt',
  input: {schema: SheGuardEnhancedProtectionInputSchema},
  output: {schema: SheGuardEnhancedProtectionOutputSchema},
  prompt: `You are an AI assistant specializing in identifying online harassment and abuse, especially towards female and underage users.

  Based on the user's description, recent messages, and demographic information, determine if enhanced protection mechanisms should be activated.

  Consider factors such as gender-based abuse, sexual harassment, stalking, and coordinated hate attacks.

  User Description: {{{userDescription}}}
  Recent Messages: {{#each recentMessages}}{{{this}}}\n{{/each}}
  Is Female: {{#if isFemale}}Yes{{else}}No{{/if}}
  Is Underage: {{#if isUnderage}}Yes{{else}}No{{/if}}

  Provide a clear reason for your recommendation.

  Set enhancedProtectionNeeded to true if enhanced protection is deemed necessary, otherwise false.
  `,
});

const sheGuardEnhancedProtectionFlow = ai.defineFlow(
  {
    name: 'sheGuardEnhancedProtectionFlow',
    inputSchema: SheGuardEnhancedProtectionInputSchema,
    outputSchema: SheGuardEnhancedProtectionOutputSchema,
  },
  async input => {
    const {output} = await sheGuardPrompt(input);
    return output!;
  }
);
