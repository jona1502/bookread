import { describe, expect, it } from 'vitest';
import { parseRecognitionResponse } from './book-recognition';

describe('parseRecognitionResponse', () => {
  it('parses structured output from a Responses API message', () => {
    const result = parseRecognitionResponse({ output: [{ content: [{ type: 'output_text', text: JSON.stringify({
      isbn13: '9783866801929', title: 'Example', authors: ['Ada Author'], publisher: null,
      language: 'de', visibleText: ['Example', 'Ada Author'], confidence: 0.96,
    }) }] }] });
    expect(result.isbn13).toBe('9783866801929');
    expect(result.confidence).toBe(0.96);
  });

  it('rejects incomplete model output', () => {
    expect(() => parseRecognitionResponse({ output: [{ content: [{ type: 'output_text', text: '{}' }] }] })).toThrow();
  });
});
