'use server';
/**
 * @fileOverview A Genkit flow for generating concise product descriptions based on provided item details.
 *
 * - generateProductDescription - A function that handles the product description generation process.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  sku: z.string().describe('The Stock Keeping Unit (SKU) of the product.'),
  name: z.string().describe('The name of the product.'),
  category: z.string().optional().describe('The category of the product, e.g., "Electronics", "Apparel", "Home Goods".'),
  features: z.array(z.string()).optional().describe('A list of key features of the product.'),
  price: z.number().optional().describe('The price of the product, used for context if needed.'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('A concise product description.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;

const generateProductDescriptionPrompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: { schema: GenerateProductDescriptionInputSchema },
  output: { schema: GenerateProductDescriptionOutputSchema },
  prompt: `You are an AI assistant tasked with generating concise and engaging product descriptions for an inventory management system.

Based on the following product details, create a brief, informative, and appealing description. Focus on highlighting key features and benefits, keeping it under 100 words.

Product Name: {{{name}}}
SKU: {{{sku}}}
{{#if category}}Category: {{{category}}}{{/if}}
{{#if features}}Features: {{#each features}}- {{{this}}}{{/each}}{{/if}}
{{#if price}}Price Context: The product is priced at $\{{{price}}}.{{/if}}

Generate a description in JSON format with a 'description' field.`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await generateProductDescriptionPrompt(input);
    return output!;
  }
);

export async function generateProductDescription(input: GenerateProductDescriptionInput): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}
