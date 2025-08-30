'use server';

/**
 * @fileOverview A skill proficiency evaluation AI agent.
 *
 * - evaluateSkillProficiency - A function that handles the skill proficiency evaluation process.
 * - EvaluateSkillProficiencyInput - The input type for the evaluateSkillProficiency function.
 * - EvaluateSkillProficiencyOutput - The return type for the evaluateSkillProficiency function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EvaluateSkillProficiencyInputSchema = z.object({
  skillDescription: z
    .string()
    .describe('A description of the user\'s experience with a particular skill.'),
});
export type EvaluateSkillProficiencyInput = z.infer<typeof EvaluateSkillProficiencyInputSchema>;

const EvaluateSkillProficiencyOutputSchema = z.object({
  coherenceScore: z
    .number()
    .describe('A score from 0 to 1 indicating the coherence of the description.'),
  strengthScore: z
    .number()
    .describe('A score from 0 to 1 indicating the strength of the description.'),
  justification: z.string().describe('A justification for the scores given.'),
});
export type EvaluateSkillProficiencyOutput = z.infer<typeof EvaluateSkillProficiencyOutputSchema>;

export async function evaluateSkillProficiency(
  input: EvaluateSkillProficiencyInput
): Promise<EvaluateSkillProficiencyOutput> {
  return evaluateSkillProficiencyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'evaluateSkillProficiencyPrompt',
  input: {schema: EvaluateSkillProficiencyInputSchema},
  output: {schema: EvaluateSkillProficiencyOutputSchema},
  prompt: `You are an expert in evaluating skill proficiency based on descriptions.

You will receive a description of a user's experience with a particular skill.
Your task is to evaluate the coherence and strength of the description and provide scores from 0 to 1 for each.
Also, provide a justification for the scores you gave.

Description: {{{skillDescription}}}

Consider these instructions:
- The description should be coherent and make sense.
- The description should be strong and indicate a high level of proficiency.
- The coherenceScore should reflect how well the description is structured and how easy it is to understand.
- The strengthScore should reflect the level of expertise and experience conveyed in the description.
`,
});

const evaluateSkillProficiencyFlow = ai.defineFlow(
  {
    name: 'evaluateSkillProficiencyFlow',
    inputSchema: EvaluateSkillProficiencyInputSchema,
    outputSchema: EvaluateSkillProficiencyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
