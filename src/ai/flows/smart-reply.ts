'use server';

/**
 * @fileOverview Generates a smart reply for contact form submissions.
 *
 * - smartReply - A function that generates a personalized automated reply.
 * - SmartReplyInput - The input type for the smartReply function.
 * - SmartReplyOutput - The return type for the smartReply function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartReplyInputSchema = z.object({
  name: z.string().describe('The name of the person submitting the form.'),
  email: z.string().email().describe('The email address of the person submitting the form.'),
  message: z.string().describe('The message content from the contact form.'),
});
export type SmartReplyInput = z.infer<typeof SmartReplyInputSchema>;

const SmartReplyOutputSchema = z.object({
  reply: z.string().describe('The personalized automated reply message.'),
});
export type SmartReplyOutput = z.infer<typeof SmartReplyOutputSchema>;

export async function smartReply(input: SmartReplyInput): Promise<SmartReplyOutput> {
  return smartReplyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartReplyPrompt',
  input: {schema: SmartReplyInputSchema},
  output: {schema: SmartReplyOutputSchema},
  prompt: `You are an AI assistant designed to generate personalized automated replies for contact form submissions on a portfolio website.

  Given the following information from the contact form submission:
  Name: {{{name}}}
  Email: {{{email}}}
  Message: {{{message}}}

  Generate a reply that acknowledges their message, expresses gratitude, and sets expectations for a response time.
  The reply should sound professional, friendly, and tailored to the content of their message.
  Keep the reply concise and under 100 words.
  DO NOT sign off the response with a name.`,
});

const smartReplyFlow = ai.defineFlow(
  {
    name: 'smartReplyFlow',
    inputSchema: SmartReplyInputSchema,
    outputSchema: SmartReplyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
