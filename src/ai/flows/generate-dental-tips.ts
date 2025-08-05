'use server';

/**
 * @fileOverview Generates personalized dental care tips using AI.
 *
 * - generateDentalTips - A function that generates dental tips based on user input.
 * - GenerateDentalTipsInput - The input type for the generateDentalTips function.
 * - GenerateDentalTipsOutput - The return type for the generateDentalTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDentalTipsInputSchema = z.object({
  age: z.number().describe('The age of the patient.'),
  dentalHealth: z.string().describe('Description of the current dental health of the patient.'),
  dietaryHabits: z.string().describe('Description of the dietary habits of the patient.'),
  oralHygieneRoutine: z.string().describe('Description of the current oral hygiene routine of the patient.'),
});
export type GenerateDentalTipsInput = z.infer<typeof GenerateDentalTipsInputSchema>;

const GenerateDentalTipsOutputSchema = z.object({
  tips: z.string().describe('Personalized dental care tips for the patient.'),
});
export type GenerateDentalTipsOutput = z.infer<typeof GenerateDentalTipsOutputSchema>;

export async function generateDentalTips(input: GenerateDentalTipsInput): Promise<GenerateDentalTipsOutput> {
  return generateDentalTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDentalTipsPrompt',
  input: {schema: GenerateDentalTipsInputSchema},
  output: {schema: GenerateDentalTipsOutputSchema},
  prompt: `You are an AI dental assistant providing personalized dental care tips to patients.

  Based on the following information about the patient, provide a few concise and actionable tips to improve their oral hygiene.

  Age: {{{age}}}
  Dental Health: {{{dentalHealth}}}
  Dietary Habits: {{{dietaryHabits}}}
  Oral Hygiene Routine: {{{oralHygieneRoutine}}}

  Tips:
`,
});

const generateDentalTipsFlow = ai.defineFlow(
  {
    name: 'generateDentalTipsFlow',
    inputSchema: GenerateDentalTipsInputSchema,
    outputSchema: GenerateDentalTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
