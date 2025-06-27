'use server';
/**
 * @fileOverview A flow for generating a hero image.
 *
 * - generateHeroImage - A function that generates an image for the hero section.
 * - HeroImageOutput - The return type for the generateHeroImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HeroImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type HeroImageOutput = z.infer<typeof HeroImageOutputSchema>;

const generateHeroImageFlow = ai.defineFlow(
  {
    name: 'generateHeroImageFlow',
    inputSchema: z.void(),
    outputSchema: HeroImageOutputSchema,
  },
  async () => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt:
        'A photorealistic image of a technician working on a complex piece of machinery, with holographic data overlays. The setting is a clean, modern industrial environment. The image should convey expertise and high technology.',
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media?.url) {
      throw new Error('Image generation failed.');
    }

    return {imageUrl: media.url};
  }
);

export async function generateHeroImage(): Promise<HeroImageOutput> {
  return generateHeroImageFlow();
}
