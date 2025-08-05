"use server";

import { generateDentalTips, GenerateDentalTipsInput } from "@/ai/flows/generate-dental-tips";
import { z } from "zod";

const dentalTipsSchema = z.object({
  age: z.coerce.number().min(1, "Age is required.").max(120),
  dentalHealth: z.string().min(10, "Please describe your dental health in at least 10 characters.").max(500),
  dietaryHabits: z.string().min(10, "Please describe your dietary habits in at least 10 characters.").max(500),
  oralHygieneRoutine: z.string().min(10, "Please describe your oral hygiene routine in at least 10 characters.").max(500),
});

export async function getDentalTips(input: GenerateDentalTipsInput) {
  const parsedInput = dentalTipsSchema.safeParse(input);

  if (!parsedInput.success) {
    const errorMessages = parsedInput.error.errors.map(e => e.message).join(', ');
    throw new Error(`Invalid input: ${errorMessages}`);
  }

  try {
    const result = await generateDentalTips(parsedInput.data);
    return result;
  } catch (error) {
    console.error("Error generating dental tips:", error);
    // It's better to return a generic error message to the user for security.
    throw new Error("Failed to generate dental tips. Please try again later.");
  }
}
