import { z } from 'zod';

const recognizedBookSchema = z.object({
  isbn13: z.string().nullable(),
  title: z.string().nullable(),
  authors: z.array(z.string()),
  publisher: z.string().nullable(),
  language: z.string().nullable(),
  visibleText: z.array(z.string()),
  confidence: z.number().min(0).max(1),
});

export type RecognizedBook = z.infer<typeof recognizedBookSchema>;

const responseFormat = {
  type: 'json_schema',
  name: 'book_recognition',
  strict: true,
  schema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      isbn13: { type: ['string', 'null'] },
      title: { type: ['string', 'null'] },
      authors: { type: 'array', items: { type: 'string' } },
      publisher: { type: ['string', 'null'] },
      language: { type: ['string', 'null'] },
      visibleText: { type: 'array', items: { type: 'string' } },
      confidence: { type: 'number', minimum: 0, maximum: 1 },
    },
    required: ['isbn13', 'title', 'authors', 'publisher', 'language', 'visibleText', 'confidence'],
  },
};

export function parseRecognitionResponse(payload: any): RecognizedBook {
  const text = payload?.output?.flatMap((item: any) => item?.content ?? [])
    .find((item: any) => item?.type === 'output_text')?.text;
  if (!text) throw new Error('OpenAI response did not contain structured output');
  return recognizedBookSchema.parse(JSON.parse(text));
}

export async function recognizeBookImage(input: {
  imageBase64: string;
  mimeType: 'image/jpeg' | 'image/png';
  locale: string;
}): Promise<RecognizedBook> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY is not configured');
  const model = process.env.OPENAI_VISION_MODEL || 'gpt-5.6-luna';
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(25000),
    body: JSON.stringify({
      model,
      store: false,
      max_output_tokens: 500,
      input: [{
        role: 'user',
        content: [
          {
            type: 'input_text',
            text: `Inspect this photo of a book cover or spine. Extract only information visibly supported by the image. Do not guess an edition or ISBN. Return ISBN-13 without spaces or hyphens only when it is visible and complete. The app locale is ${input.locale}.`,
          },
          { type: 'input_image', image_url: `data:${input.mimeType};base64,${input.imageBase64}`, detail: 'auto' },
        ],
      }],
      text: { format: responseFormat },
    }),
  });
  if (!response.ok) throw new Error(`OpenAI recognition failed with status ${response.status}`);
  return parseRecognitionResponse(await response.json());
}
