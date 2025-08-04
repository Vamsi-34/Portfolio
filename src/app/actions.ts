'use server';

import { z } from 'zod';
import { smartReply, type SmartReplyInput, type SmartReplyOutput } from '@/ai/flows/smart-reply';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type FormSchema = z.infer<typeof formSchema>;

export async function handleContactSubmit(data: FormSchema): Promise<SmartReplyOutput> {
  const validatedData = formSchema.parse(data);

  // Here you would typically save the form data to a database like Firestore
  // and trigger an email notification.
  // e.g., await db.collection('contacts').add(validatedData);

  console.log('Form data received:', validatedData);

  // Call the Genkit smart reply flow
  try {
    const reply = await smartReply(validatedData);
    return reply;
  } catch (error) {
    console.error('Error generating smart reply:', error);
    // Fallback reply in case of AI error
    return {
      reply: `Thank you for your message, ${validatedData.name}. We have received it and will get back to you as soon as possible.`
    };
  }
}
