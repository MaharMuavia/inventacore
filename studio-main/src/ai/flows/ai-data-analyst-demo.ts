'use server';
/**
 * @fileOverview A demo AI Data Analyst tool that showcases InventaCore's capabilities.
 *
 * - aiDataAnalystDemo - A function that handles the AI Data Analyst demo process.
 * - AIDataAnalystDemoInput - The input type for the aiDataAnalystDemo function.
 * - AIDataAnalystDemoOutput - The return type for the aiDataAnalystDemo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDataAnalystDemoInputSchema = z.object({
  query: z.string().describe('The query to be answered by the AI Data Analyst.'),
});
export type AIDataAnalystDemoInput = z.infer<typeof AIDataAnalystDemoInputSchema>;

const AIDataAnalystDemoOutputSchema = z.object({
  answer: z.string().describe('The answer from the AI Data Analyst.'),
});
export type AIDataAnalystDemoOutput = z.infer<typeof AIDataAnalystDemoOutputSchema>;

// Get API key status at module level
const hasApiKey = !!(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY);

// Define flow and prompt only if API key exists
let aiDataAnalystDemoFlow: ((input: AIDataAnalystDemoInput) => Promise<AIDataAnalystDemoOutput>) | undefined;

if (hasApiKey) {
    // Sample dataset
    const sampleData = `Date,Product,Category,UnitsSold,Revenue
2023-01-15,Laptop,Electronics,50,75000
2023-01-16,Mouse,Electronics,200,5000
2023-01-17,Keyboard,Electronics,150,11250
2023-02-10,T-Shirt,Apparel,300,6000
2023-02-11,Jeans,Apparel,150,9000
2023-03-05,Coffee Mug,Home Goods,500,2500
2023-03-06,Desk Chair,Furniture,30,6000
2023-04-20,Laptop,Electronics,40,60000
2023-04-21,Headphones,Electronics,180,18000
2023-05-18,Shorts,Apparel,250,5000
2023-05-19,Socks,Apparel,1000,5000
2023-06-22,Book,Media,800,12000
2023-06-23,Desk Chair,Furniture,25,5000`;

    const PromptInputSchema = AIDataAnalystDemoInputSchema.extend({
      data: z.string(),
    });

    const prompt = ai.definePrompt({
      name: 'aiDataAnalystDemoPrompt',
      input: {schema: PromptInputSchema},
      output: {schema: AIDataAnalystDemoOutputSchema},
      prompt: `You are an expert AI Data Analyst. A user will ask you a question about the following dataset. Your job is to analyze the data and provide a clear, concise, and helpful answer.

Here is the sales data in CSV format:
\`\`\`csv
{{{data}}}
\`\`\`

When answering, do not just state the data. Provide insights. For example, if asked for total revenue, calculate it and present it clearly. If asked about top products, find them and list them. Be friendly and conversational.

User's Question: {{{query}}}`,
    });

    aiDataAnalystDemoFlow = ai.defineFlow(
      {
        name: 'aiDataAnalystDemoFlow',
        inputSchema: AIDataAnalystDemoInputSchema,
        outputSchema: AIDataAnalystDemoOutputSchema,
      },
      async input => {
        const {output} = await prompt({...input, data: sampleData});
        return output!;
      }
    );
}

export async function aiDataAnalystDemo(
  input: AIDataAnalystDemoInput
): Promise<AIDataAnalystDemoOutput> {
  if (!hasApiKey || !aiDataAnalystDemoFlow) {
    return {
      answer:
        'AI feature is not configured. Please add your Gemini API key to the .env file.',
    };
  }
  return aiDataAnalystDemoFlow(input);
}
