"use server";

import { z } from "zod";
import { evaluateSkillProficiency } from "@/ai/flows/evaluate-skill-proficiency";

const formSchema = z.object({
  skillDescription: z.string().min(50, {
    message: "Description must be at least 50 characters.",
  }),
});

export async function handleSkillEvaluation(values: z.infer<typeof formSchema>) {
  try {
    const result = await evaluateSkillProficiency(values);
    return result;
  } catch (error) {
    console.error(error);
    return null;
  }
}
