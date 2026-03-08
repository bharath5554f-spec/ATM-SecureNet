'use server';
/**
 * @fileOverview A Genkit flow for generating a secure 6-digit One-Time Password (OTP).
 *
 * - generateSecureOtp - A function that handles the OTP generation process.
 * - GenerateSecureOtpInput - The input type for the generateSecureOtp function (currently empty).
 * - GenerateSecureOtpOutput - The return type for the generateSecureOtp function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateSecureOtpInputSchema = z.object({
  // No specific input is required for generating the OTP itself, 
  // but it's good practice to have an input schema even if empty for future extensibility.
}).describe('Input for generating a secure 6-digit OTP.');
export type GenerateSecureOtpInput = z.infer<typeof GenerateSecureOtpInputSchema>;

const GenerateSecureOtpOutputSchema = z.object({
  otp: z.string().length(6).regex(/^\d{6}$/).describe('A unique, 6-digit One-Time Password.'),
}).describe('Output containing the generated 6-digit OTP.');
export type GenerateSecureOtpOutput = z.infer<typeof GenerateSecureOtpOutputSchema>;

export async function generateSecureOtp(input: GenerateSecureOtpInput): Promise<GenerateSecureOtpOutput> {
  return generateSecureOtpFlow(input);
}

const otpGenerationPrompt = ai.definePrompt({
  name: 'otpGenerationPrompt',
  input: { schema: GenerateSecureOtpInputSchema },
  output: { schema: GenerateSecureOtpOutputSchema },
  prompt: `Generate a unique, 6-digit numeric One-Time Password (OTP). Ensure the OTP consists only of digits and is exactly 6 characters long.

Example:
{
  "otp": "123456"
}

Strictly adhere to the output schema.`,
});

const generateSecureOtpFlow = ai.defineFlow(
  {
    name: 'generateSecureOtpFlow',
    inputSchema: GenerateSecureOtpInputSchema,
    outputSchema: GenerateSecureOtpOutputSchema,
  },
  async (input) => {
    const { output } = await otpGenerationPrompt(input);
    if (!output) {
      throw new Error('Failed to generate OTP.');
    }
    return output;
  }
);
