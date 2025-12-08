'use server';

/**
 * @fileOverview Analyzes a story image to generate a title and descriptive tags.
 *
 * - analyzeStoryImage - A function that analyzes an image and returns a title and tags.
 * - AnalyzeStoryImageInput - The input type for the analyzeStoryImage function.
 * - AnalyzeStoryImageOutput - The return type for the analyzeStoryImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeStoryImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      'The story image as a data URI. It must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});
export type AnalyzeStoryImageInput = z.infer<typeof AnalyzeStoryImageInputSchema>;

const AnalyzeStoryImageOutputSchema = z.object({
  title: z.string().describe('A short, engaging, and descriptive title for the image, suitable for a parent seeing a photo of their child. Should be 3-5 words long.'),
  aiHint: z.string().describe('Two or three keywords that describe the main subjects of the image (e.g., "child drawing", "playing outside").'),
});
export type AnalyzeStoryImageOutput = z.infer<typeof AnalyzeStoryImageOutputSchema>;

export async function analyzeStoryImage(input: AnalyzeStoryImageInput): Promise<AnalyzeStoryImageOutput> {
  return storyAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'storyAnalyzerPrompt',
  input: {schema: AnalyzeStoryImageInputSchema},
  output: {schema: AnalyzeStoryImageOutputSchema},
  prompt: `You are an expert at creating engaging and heartwarming photo captions for parents.
  
  Analyze the following image of a child's activity. Based on the image, generate a short, positive, and descriptive title. Also, provide a few keywords for a hint.

  For example, if you see a child painting, a good title would be "A little artist at work!" and the hint could be "child painting".
  
  Image: {{media url=imageDataUri}}`,
});

const storyAnalyzerFlow = ai.defineFlow(
  {
    name: 'storyAnalyzerFlow',
    inputSchema: AnalyzeStoryImageInputSchema,
    outputSchema: AnalyzeStoryImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
