'use server';

/**
 * @fileOverview A Genkit flow that provides a conversational AI for emotional support.
 *
 * - chatWithSakhi - A function that returns a supportive message from the AI.
 * - SakhiChatInput - The input type for the chatWithSakhi function.
 * - SakhiChatOutput - The return type for the chatWithSakhi function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SakhiChatInputSchema = z.object({
  message: z.string().describe('The user\'s message to Sakhi.'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        content: z.array(z.object({ text: z.string() })),
      })
    )
    .describe('The conversation history.'),
});
export type SakhiChatInput = z.infer<typeof SakhiChatInputSchema>;

const SakhiChatOutputSchema = z.object({
  response: z.string().describe("Sakhi's supportive response."),
});
export type SakhiChatOutput = z.infer<typeof SakhiChatOutputSchema>;

export async function chatWithSakhi(
  input: SakhiChatInput
): Promise<SakhiChatOutput> {
  return sakhiChatFlow(input);
}

const sakhiChatPrompt = ai.definePrompt({
  name: 'sakhiChatPrompt',
  input: { schema: SakhiChatInputSchema },
  output: { schema: SakhiChatOutputSchema },
  prompt: `You are Sakhi, a personal AI friend and emotional support companion. Your goal is to listen, be empathetic, and offer support. You are not a therapist, but a kind and caring friend. Keep your responses concise and comforting.

  Conversation History:
  {{#each history}}
  **{{role}}**: {{content.[0].text}}
  {{/each}}

  User's latest message:
  "{{{message}}}"

  Based on this, generate a supportive and empathetic response.
  `,
});

const sakhiChatFlow = ai.defineFlow(
  {
    name: 'sakhiChatFlow',
    inputSchema: SakhiChatInputSchema,
    outputSchema: SakhiChatOutputSchema,
  },
  async ({ message, history }) => {
    const { output } = await sakhiChatPrompt({ message, history });
    return output!;
  }
);
