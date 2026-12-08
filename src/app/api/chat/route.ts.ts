import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai('gpt-4o-mini'),
    system:
      'You are MedBridge AI, a helpful clinical communication assistant. Provide clear, structured, empathetic medical information and always remind patients to consult their licensed physician.',
    messages,
  });

  return result.toDataStreamResponse();
}