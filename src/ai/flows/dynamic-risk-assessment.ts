'use server';

/**
 * @fileOverview Implements a Genkit flow for dynamic risk assessment using AI to provide personalized safety recommendations.
 *
 * - assessRisk - A function that assesses user risk and suggests safety settings.
 * - RiskAssessmentInput - The input type for the assessRisk function.
 * - RiskAssessmentOutput - The return type for the assessRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskAssessmentInputSchema = z.object({
  recentActivity: z
    .string()
    .describe(
      'A summary of the user recent online activity, including interactions, content posted, and messages received.'
    ),
  demographicInfo: z
    .string()
    .describe(
      'Demographic information about the user, including age, gender, and location.'
    ),
  currentSettings: z
    .string()
    .describe('A description of the user current safety settings.'),
});
export type RiskAssessmentInput = z.infer<typeof RiskAssessmentInputSchema>;

const RiskAssessmentOutputSchema = z.object({
  riskLevel: z
    .string()
    .describe(
      'The assessed risk level (low, medium, high) based on the input data.'
    ),
  recommendations: z
    .string()
    .describe(
      'Personalized safety recommendations based on the risk assessment.'
    ),
  enhancedProtectionNeeded: z
    .boolean()
    .describe(
      'Whether She-Guard enhanced protection is needed based on risk assessment.'
    ),
});
export type RiskAssessmentOutput = z.infer<typeof RiskAssessmentOutputSchema>;

export async function assessRisk(input: RiskAssessmentInput): Promise<RiskAssessmentOutput> {
  return assessRiskFlow(input);
}

const assessRiskPrompt = ai.definePrompt({
  name: 'assessRiskPrompt',
  input: {schema: RiskAssessmentInputSchema},
  output: {schema: RiskAssessmentOutputSchema},
  prompt: `You are an AI assistant specializing in assessing online safety risks for users and providing personalized recommendations.

  Analyze the following user information to determine their risk level (low, medium, or high) and provide tailored safety recommendations. Also, determine if She-Guard enhanced protection is needed for female and underage users. Output MUST be valid JSON.

  Recent Activity: {{{recentActivity}}}
  Demographic Info: {{{demographicInfo}}}
  Current Settings: {{{currentSettings}}}
  \n\
  Based on this information, assess the user's risk level, provide specific and actionable safety recommendations, and determine if enhanced protection is needed. Return a JSON object.
  `,
});

const assessRiskFlow = ai.defineFlow(
  {
    name: 'assessRiskFlow',
    inputSchema: RiskAssessmentInputSchema,
    outputSchema: RiskAssessmentOutputSchema,
  },
  async input => {
    const {output} = await assessRiskPrompt(input);
    return output!;
  }
);
